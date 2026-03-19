import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Target, ExternalLink, Github, Mail, Phone, MapPin, 
  Send, ShoppingCart, TrendingUp, Package, Users, Zap, 
  CodeXml, Palette, Rocket, Instagram, Linkedin, Youtube, Twitter, Facebook
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';


// Import local images - TS declarations added below if needed
import portfolioImg from './images/portfolio.jpeg';
import auredietImg from './images/aurediet.jpg';
import salexImg from './images/SALEX1.jpg';
import explainerImg from './images/explainerAI.jpeg';
import firstphotoImg from './images/firstphoto.png';

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'ayushhexplores', href: '#ayushhexplores' },
    { name: 'saleX', href: '#salex' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f0f0f]/90 backdrop-blur-md border-b border-[#00d4ff]/30 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#hero" className="text-2xl font-bold text-[#00d4ff] hover:opacity-80 transition-opacity">AYUSH</a>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-white hover:text-[#00d4ff] transition-colors text-sm font-medium">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-[#00d4ff] text-[#0f0f0f] px-5 py-2 rounded-md font-semibold hover:opacity-80 transition-opacity text-sm">
              Let's Connect
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1a1a1a] border-b border-[#00d4ff]"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:text-[#00d4ff] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="inline-block text-center bg-[#00d4ff] text-[#0f0f0f] px-5 py-2 rounded-md font-semibold hover:opacity-80 transition-opacity"
              >
                Let's Connect
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="hero" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
    <div className="absolute top-1/4 -left-20 w-64 h-64 bg-[#00d4ff]/10 blur-[100px] rounded-full" />
    <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-[#ffd700]/10 blur-[100px] rounded-full" />
    
    <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full relative z-10">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 space-y-6"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight">AYUSH</h1>
          <p className="text-[#00d4ff] text-xl md:text-2xl font-medium">B.Tech Student | Entrepreneur in Progress</p>
          <p className="text-gray-400 text-lg max-w-lg">Building Skills, Startups & Income Publicly. Documenting the journey from idea to impact.</p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#ayushhexplores" className="inline-block text-center px-8 py-4 bg-[#00d4ff] text-[#0f0f0f] rounded-md font-bold hover:scale-105 transition-all shadow-lg shadow-[#00d4ff]/20">
              Explore Projects
            </a>
            <a href="#contact" className="inline-block text-center px-8 py-4 bg-white/5 border border-white/10 text-white rounded-md font-bold hover:bg-white/10 transition-all backdrop-blur-sm">
              Connect With Me
            </a>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 text-center"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-[#00d4ff] blur-[40px] opacity-20 rounded-full" />
          <img 
              alt="Ayush Professional Photo" 
              className="w-full max-w-[420px] mx-auto rounded-2xl shadow-2xl object-cover relative z-10 border border-white/10" 
              src={firstphotoImg}
            />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 bg-[#0f0f0f] relative">
    <div className="max-w-6xl mx-auto px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#ffd700] mb-4">Not Just Another Engineering Student</h2>
        <div className="w-20 h-1 bg-[#ffd700] mx-auto" />
      </motion.div>
      
      <div className="flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1 text-center"
        >
          <img 
            alt="About Ayush" 
            className="w-full max-w-[350px] mx-auto rounded-2xl shadow-2xl object-cover border border-white/5" 
            src={portfolioImg}
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1 space-y-6"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            An active member of <span className="text-[#00d4ff] font-semibold">CIIE</span> (Center for Innovation, Incubation & Entrepreneurship Cell), where I collaborate with like-minded innovators to transform ideas into reality.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Led a team in the <span className="text-[#00d4ff] font-semibold">Smart India Hackathon (SIH)</span>, tackling real-world problems with innovative technological solutions.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            I believe in going beyond the syllabus to master skills that truly matter — from web development to content creation.
          </p>
          <div className="pt-4 border-l-2 border-[#ffd700] pl-6 italic">
            <p className="text-white text-xl font-medium mb-2">"I document growth, not perfection."</p>
            <p className="text-gray-400">Every project, every mistake, every achievement is part of my journey to becoming better than yesterday.</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Projects = () => {
  const projects = [
    {
      title: "SaleX",
      description: "SaleX is an online general e-commerce brand for selling trending, problem-solving products via dropshipping. Focus on viral products and high profit margins.",
      image: salexImg,
      tags: ["E-commerce","Shopify"],
      link: "https://smg9hk-nr.myshopify.com/",
      github: "#"
    },
    {
      title: "Aurediet",
      description: "AI-powered diet and nutrition management system (SIH 2025). Combines modern nutrition science with Ayurveda for personalized diet suggestions.",
      image: auredietImg,
      tags: ["Html", "CSS", "Javascript" ,"AI"],
      link: "https://dev-aurediet.pantheonsite.io/",
      github: "#"
    },
    {
      title: "explainerAI",
      description: "A digital explainer platform that simplifies major trending events and global developments into clear, easy-to-understand short videos.",
      image: explainerImg,
      tags: ["Socialpages", "AI", "Content"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section id="ayushhexplores" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold text-[#ffd700] mb-6"
          >
            ayushhexplores
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg max-w-3xl mx-auto"
          >
            Exploring life, mindset & everyday moments. Documenting real life. Learning. Building. Becoming better every day.
          </motion.p>
          
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <div className="px-6 py-3 bg-white/5 border border-[#00d4ff]/30 rounded-xl flex items-center gap-3">
              <Zap className="text-[#00d4ff] text-2xl font-bold" />
              <span className="text-gray-400 font-medium">0+ Projects</span>
            </div>
            <div className="px-6 py-3 bg-white/5 border border-[#00d4ff]/30 rounded-xl flex items-center gap-3">
              <Users className="text-[#00d4ff] text-2xl font-bold" />
              <span className="text-gray-400 font-medium">0+ Followers</span>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-[#00d4ff]/20 rounded-2xl p-8 mb-20 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="p-4 bg-[#ffd700]/10 rounded-2xl">
            <Target className="text-[#ffd700]" size={48} />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Building Real Solutions</h3>
            <p className="text-gray-400 text-lg">From hackathons to real-world applications, I'm exploring the intersection of technology and impact. Every line of code is a step toward financial freedom.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden group hover:border-[#00d4ff]/50 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={project.image} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent opacity-60" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00d4ff] transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 text-[#00d4ff] text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.link} className="flex-1 flex items-center justify-center gap-2 bg-[#00d4ff] text-[#0f0f0f] py-2.5 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a href={project.github} className="flex-1 flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-all">
                    <Github size={16} /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: "Technical Skills",
      icon: <CodeXml size={32} />,
      skills: ["HTML/CSS/JS", "React & Node.js" ,"DSA in java", "Git & GitHub"]
    },
    {
      title: "Creative Skills",
      icon: <Palette size={32} />,
      skills: ["Video Editing", "Content Creation", "Social Marketing", "Storytelling"]
    },
    {
      title: "Startup & Innovation",
      icon: <Rocket size={32} />,
      skills: ["SIH Team Lead", "CIIE Member", "Problem Solving", "Team Leadership"]
    },
    {
      title: "Personal Growth",
      icon: <TrendingUp size={32} />,
      skills: ["Gym Discipline", "Public Speaking", "Communication", "Time Management", "Growth Mindset"]
    },
    {
      title: "Hobbies & Interests",
      icon: <TrendingUp size={32} />,
      skills: ["Travelling", "Meeting new people", "Living alone", "Learning new skills"]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-[#ffd700] text-center mb-20"
        >
          What I'm Building
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div 
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#1a1a1a] p-8 rounded-2xl border border-white/5 hover:border-[#00d4ff]/30 transition-all duration-300"
            >
              <div className="text-[#00d4ff] mb-6">{group.icon}</div>
              <h3 className="text-xl font-bold text-white mb-6">{group.title}</h3>
              <ul className="space-y-3">
                {group.skills.map(skill => (
                  <li key={skill} className="text-gray-400 text-sm flex items-center gap-2">
                    <div className="w-1 h-1 bg-[#00d4ff] rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SaleX = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Construct WhatsApp message
    const message = `*New saleX Waitlist Signup*\n\n*Email:* ${email}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917380707102?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setTimeout(() => setSubmitted(false), 5000);
    setEmail('');
  };

  return (
    <section id="salex" className="py-32 bg-[#0f0f0f] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-[#00d4ff]/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block mb-6 px-4 py-1.5 bg-[#00d4ff]/10 border border-[#00d4ff]/30 rounded-full"
          >
            <span className="text-[#00d4ff] font-bold text-xs tracking-widest uppercase">Coming Soon</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-[#ffd700] mb-8 tracking-tighter"
          >
            saleX
          </motion.h2>
          <p className="text-2xl md:text-3xl text-white font-medium mb-6">The Ultimate Sales & E-Commerce Platform</p>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-12">
            Revolutionize your online business with AI-powered sales tools, smart analytics, and seamless inventory management.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              className="flex-1 h-14 rounded-xl px-6 bg-[#1a1a1a] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00d4ff] transition-all" 
              placeholder="Enter your email" 
              required 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              className="h-14 px-8 bg-[#00d4ff] text-[#0f0f0f] font-bold rounded-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#00d4ff]/20"
              type="submit"
            >
              Join Waitlist
            </button>
          </form>
          <AnimatePresence>
            {submitted && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-emerald-400 font-medium"
              >
                Success! You're on the list.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { title: "Smart Selling", icon: <ShoppingCart />, desc: "AI-powered tools to optimize your sales strategy." },
            { title: "Growth Analytics", icon: <TrendingUp />, desc: "Real-time insights to track your business growth." },
            { title: "Inventory", icon: <Package />, desc: "Seamlessly manage products with automated tracking." },
            { title: "Customer Insights", icon: <Users />, desc: "Deep analytics to understand your audience better." }
          ].map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1a1a1a] p-8 rounded-2xl border border-white/5 hover:border-[#00d4ff]/30 transition-all group"
            >
              <div className="w-14 h-14 bg-[#00d4ff]/10 rounded-xl flex items-center justify-center mb-6 text-[#00d4ff] group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

const SocialEcosystem = () => {
  const ventures = [
    {
      name: "Ayush (Main)",
      tagline: "Personal Branding & Updates",
      links: {
        youtube: "https://www.youtube.com/@ayushhexplores",
        instagram: "https://www.instagram.com/mr_ayush_1.0/",
        facebook: "#",
        x: "https://x.com/x_ayushExplores"
      }
    },
    {
      name: "ayushhexplores",
      tagline: "Tech, Travel & Vlogs",
      links: {
        youtube: "https://www.youtube.com/@ayushhexplores",
        instagram: "https://www.instagram.com/ayushhexplores/",
        facebook: "https://www.facebook.com/profile.php?id=61586108603438",
        x: "https://x.com/x_ayushExplores"
      }
    },
    {
      name: "explainerAI",
      tagline: "Breaking down global events & major updates Simple. Clear. Impact-focused. Daily explainers",
      links: {
        youtube: "https://www.youtube.com/@explainerAI1",
        instagram: "https://www.instagram.com/explainer_ai_/",
        facebook: "https://www.facebook.com/profile.php?id=61588201150651",
        x: "https://x.com/explainer_AI_"
      }
    },
    {
      name: "saleX",
      tagline: "E-Commerce & Sales ",
      links: {
        youtube: "#",
        instagram: "https://www.instagram.com/shopsalex.in/",
        facebook: "https://www.facebook.com/profile.php?id=61581340664271",
        x: "#"
      }
    },
    {
      name: "aurediet",
      tagline: "AI-Powered • Ayurveda-Backed • Doctor-Approved Diet & Nutrition Management ",
      links: {
        youtube: "#",
        instagram: "https://www.instagram.com/aurediet/",
        facebook: "#",
        x: "#"
      }
    }
  ];

  return (
    <section id="ecosystem" className="py-32 bg-[#0f0f0f] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black text-[#ffd700] mb-6 uppercase tracking-tighter">
            Digital Ecosystem
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Connect with my various ventures and personal pages across the web.
          </p>
          <div className="w-24 h-1.5 bg-[#00d4ff] mx-auto mt-8 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ventures.map((venture, idx) => (
            <motion.div
              key={venture.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#1a1a1a] border border-[#00d4ff]/20 rounded-2xl p-8 hover:border-[#00d4ff] transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4ff]/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-[#00d4ff]/10 transition-colors" />
              
              <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight group-hover:text-[#00d4ff] transition-colors">
                {venture.name}
              </h3>
              <p className="text-gray-500 text-sm mb-8 font-medium italic">
                {venture.tagline}
              </p>

              <div className="flex gap-4 relative z-10">
                <a href={venture.links.youtube} target="_blank" className="w-12 h-12 bg-[#0f0f0f] border border-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500/50 transition-all transform hover:-translate-y-1">
                  <Youtube size={20} />
                </a>
                <a href={venture.links.instagram} target="_blank" className="w-12 h-12 bg-[#0f0f0f] border border-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-pink-500 hover:border-pink-500/50 transition-all transform hover:-translate-y-1">
                  <Instagram size={20} />
                </a>
                
                <a href={venture.links.x} target="_blank" className="w-12 h-12 bg-[#0f0f0f] border border-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-white/50 transition-all transform hover:-translate-y-1">
                  <Twitter size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};




const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    
    // Construct WhatsApp message
    const message = `*New Contact Form Submission*\n\n*Name:* ${formState.name}\n*Email:* ${formState.email}\n*Subject:* ${formState.subject}\n*Message:* ${formState.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917380707102?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setStatus('Message Sent!');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Let's Work Together
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Open to collaborations, freelance projects & startup discussions.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">Get In Touch</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Whether you have a project in mind, need a collaborator, or just want to connect — I'd love to hear from you.
              </p>
            </div>
            
            <div className="space-y-8">
              {[
                { icon: <Mail />, label: "Email", value: "ayushk9589@gmail.com", href: "mailto:ayushk9589@gmail.com" },
                { icon: <Phone />, label: "Phone", value: "+91 7380707102", href: "tel:+917380707102" },
                { icon: <MapPin />, label: "Location", value: "India", href: "#" }
              ].map(item => (
                <div key={item.label} className="flex items-start gap-6 group">
                  <div className="w-14 h-14 bg-[#00d4ff]/10 rounded-2xl flex items-center justify-center text-[#00d4ff] group-hover:bg-[#00d4ff] group-hover:text-[#0f0f0f] transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">{item.label}</p>
                    <a href={item.href} className="text-white text-xl font-medium hover:text-[#00d4ff] transition-colors">{item.value}</a>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <h4 className="text-white font-bold mb-6">Social Presence</h4>
              <div className="flex gap-4">
                {[
                  { icon: <Github />, href: "https://github.com/ayushk9589-code" },
                  { icon: <Linkedin />, href: "https://www.linkedin.com/in/ayush-kumar-98aa50338/" },
                  { icon: <Instagram />, href: "https://www.instagram.com/mr_ayush_1.0/" },
                  { icon: <Youtube />, href: "https://www.youtube.com/@ayushhexplores" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#00d4ff] hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/5 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-[#1a1a1a] p-10 rounded-3xl border border-white/5 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Name</label>
                  <input 
                    required 
                    className="w-full h-14 px-6 bg-[#0f0f0f] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00d4ff] transition-all" 
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email</label>
                  <input 
                    required 
                    type="email"
                    className="w-full h-14 px-6 bg-[#0f0f0f] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00d4ff] transition-all" 
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Subject</label>
                <input 
                  required 
                  className="w-full h-14 px-6 bg-[#0f0f0f] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00d4ff] transition-all" 
                  placeholder="Project Collaboration"
                  value={formState.subject}
                  onChange={(e) => setFormState({...formState, subject: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea 
                  required 
                  rows={5}
                  className="w-full p-6 bg-[#0f0f0f] border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#00d4ff] transition-all resize-none" 
                  placeholder="Tell me about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
              </div>
              <button 
                type="submit" 
                className="w-full h-16 bg-[#00d4ff] text-[#0f0f0f] rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#00d4ff]/20"
              >
                <Send size={20} /> {status || 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black text-white py-20 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-3xl font-black text-[#00d4ff]">AYUSH</h3>
          <p className="text-gray-400 text-lg max-w-md">
            B.Tech Student | Entrepreneur in Progress. Building in public, learning every day, and creating impact through technology.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'ayushhexplores', 'saleX', 'Contact'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-gray-500 hover:text-[#00d4ff] transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Legal</h4>
          <ul className="space-y-4">
            <li><a href="#" className="text-gray-500 hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="text-gray-500 hover:text-white">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-600 text-sm">© 2026 AYUSH. All rights reserved.</p>
      
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-[#0f0f0f] text-white selection:bg-[#00d4ff] selection:text-[#0f0f0f]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <SaleX />
        <SocialEcosystem />
        <Contact />

      </main>
      <Footer />
    </div>
  );
}
