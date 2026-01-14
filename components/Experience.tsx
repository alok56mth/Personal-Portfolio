import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { 
  Briefcase, Calendar, MapPin, Sparkles, 
  ClipboardList, Search, PenTool, Code, ShieldCheck, Rocket, Terminal
} from 'lucide-react';
import { EXPERIENCES } from '../constants';
import SectionTitle from './SectionTitle';

// --- Hacker Scramble Text Component ---
const ScrambleText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";
  
  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        text.split("").map((char, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
  };

  return (
    <motion.h3 
      onMouseEnter={scramble}
      className="text-3xl font-black text-white mb-3 group-hover:text-neon transition-colors duration-300 tracking-tight leading-none cursor-default"
    >
      {displayText}
    </motion.h3>
  );
};

// --- Premium SDLC Animation Component ---
const SDLCAnimation = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SDLC_STAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[400px] flex items-center justify-center md:-ml-20">
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 bg-neon/5 blur-[100px] rounded-full" />
      </div>

      {/* Radar Sweep Effect */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute w-[300px] h-[300px] rounded-full border border-neon/5 pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-[150px] bg-gradient-to-tr from-neon/20 to-transparent rounded-tr-full origin-bottom-left -rotate-45 blur-sm" />
      </motion.div>

      {/* Multiple Rotating Rings */}
      <div className="absolute w-56 h-56 border border-neon/10 rounded-full animate-spin-slow opacity-50" />
      <div className="absolute w-44 h-44 border border-dashed border-neon/20 rounded-full animate-reverse-spin" />
      
      {/* Tech Core */}
      <div className="relative w-32 h-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-neon/10 rounded-full blur-xl animate-pulse" />
        <div className="z-10 bg-[#0d0d0d] p-4 rounded-full border border-neon/40 shadow-neon-strong">
          <motion.div
            animate={{ rotateY: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Code size={40} className="text-neon" />
          </motion.div>
        </div>
      </div>

      {/* Orbiting Icons & Particle Streams */}
      {SDLC_STAGES.map((Stage, index) => {
        const angle = (index / SDLC_STAGES.length) * Math.PI * 2;
        const x = Math.cos(angle) * 140;
        const y = Math.sin(angle) * 140;
        const isActive = activeStep === index;

        return (
          <React.Fragment key={index}>
            {/* Orbiting Node */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0.3 }}
              animate={{ 
                scale: isActive ? 1.25 : 1,
                opacity: isActive ? 1 : 0.5,
                x, y,
                filter: isActive ? 'drop-shadow(0 0 12px rgba(33, 255, 144, 0.6))' : 'none'
              }}
              className={`absolute p-4 rounded-2xl bg-[#0a0a0a] border ${
                isActive ? 'border-neon shadow-neon' : 'border-white/10'
              } flex flex-col items-center gap-1.5 z-20 transition-all duration-500`}
            >
              <Stage.icon size={24} className={isActive ? 'text-neon' : 'text-gray-500'} />
              {isActive && (
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-[10px] font-mono text-neon font-bold uppercase tracking-[0.2em] whitespace-nowrap"
                >
                  {Stage.label}
                </motion.span>
              )}
            </motion.div>

            {/* Connection Line to Core */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: isActive ? 0.3 : 0.1 }}
              style={{ 
                position: 'absolute',
                width: '140px',
                height: '1px',
                background: `linear-gradient(90deg, transparent, ${isActive ? '#21FF90' : 'rgba(255,255,255,0.2)'})`,
                transform: `rotate(${angle * (180/Math.PI)}deg)`,
                transformOrigin: 'left center',
                left: '50%',
                top: '50%',
                zIndex: 10
              }}
            />
          </React.Fragment>
        );
      })}

      {/* Circular Data Stream Particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{ rotate: 360 }}
          transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
          className="absolute w-[280px] h-[280px] pointer-events-none"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-neon shadow-neon" />
        </motion.div>
      ))}
    </div>
  );
};

const SDLC_STAGES = [
  { icon: ClipboardList, label: 'Planning' },
  { icon: Search, label: 'Analyis' },
  { icon: PenTool, label: 'Design' },
  { icon: Code, label: 'Dev' },
  { icon: ShieldCheck, label: 'QA' },
  { icon: Rocket, label: 'Launch' },
];

// --- Interactive 3D Card Wrapper ---
const ExperienceCard = ({ exp, index }: { exp: any, index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);
  const isPresent = exp.duration.toLowerCase().includes('present');

  function handleMouse(event: React.MouseEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div 
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="relative p-[1px] group rounded-3xl"
    >
      {/* Border Tracking Light */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-neon to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl blur-xl shadow-[inset_0_0_20px_rgba(33,255,144,0.1)]"
        style={{ x, y }}
      />
      
      <div className="relative bg-[#080808]/90 backdrop-blur-3xl p-8 md:p-12 rounded-3xl border border-white/5 group-hover:border-neon/30 transition-all duration-500 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
          <div className="bg-neon/5 text-neon text-[10px] uppercase tracking-[0.3em] font-black px-5 py-2 rounded-full border border-neon/20 flex items-center gap-3">
            <Sparkles size={16} className="animate-pulse" />
            Verified Career
          </div>
          <span className="text-xs font-mono text-gray-400 bg-white/5 px-4 py-2 rounded-lg flex items-center gap-2 border border-white/5">
            <Calendar size={14} className="text-neon" /> {exp.duration}
          </span>
        </div>

        <ScrambleText text={exp.position} />
        
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4 mb-10 text-sm">
          <span className="text-neon font-black flex items-center gap-3 bg-neon/5 px-4 py-2 rounded-xl">
             <Briefcase size={20} /> {exp.company}
          </span>
          <span className="text-gray-500 flex items-center gap-2.5 font-medium italic">
            <MapPin size={20} /> {exp.location}
          </span>
        </div>

        <ul className="space-y-6">
          {exp.description.map((item, i) => (
            <li key={i} className="text-gray-400 text-sm leading-relaxed flex gap-5 group/item">
              <div className="mt-2.5 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-neon group-hover/item:bg-neon transition-all duration-300 shadow-neon" />
              </div>
              <span className="group-hover/item:text-gray-100 transition-colors duration-300 font-medium">{item}</span>
            </li>
          ))}
        </ul>

         {/* Tech Glyph Decoration */}
         <div className="absolute bottom-6 right-8 opacity-10 group-hover:opacity-40 transition-opacity duration-500">
            <Terminal size={60} />
         </div>
      </div>
    </motion.div>
  );
};

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end center"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      {/* Floating Technical Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.05, y: Math.random() * 1000 }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity }}
            className="absolute font-mono text-xs text-neon/10"
            style={{ left: `${Math.random() * 100}%` }}
          >
            {`0x${Math.random().toString(16).slice(2, 6).toUpperCase()}`}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle title="work experience" />

        <div className="relative mt-32">
          {/* Timeline Line with Gradient Glow */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-[1px] bg-white/5 overflow-hidden">
            <motion.div 
              style={{ scaleY, originY: 0 }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-neon to-transparent shadow-[0_0_15px_#21FF90]"
            />
          </div>

          <div className="space-y-40">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "circOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} relative`}
              >
                {/* Timeline Node */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-40">
                  <div className="w-6 h-6 rounded-full bg-[#050505] border-2 border-neon flex items-center justify-center shadow-neon">
                     <div className="w-2.5 h-2.5 rounded-full bg-neon animate-pulse" />
                  </div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-[48%] ${index % 2 === 0 ? 'md:pl-0' : 'md:pr-0'} pl-10 md:pl-0`}>
                  <ExperienceCard exp={exp} index={index} />
                </div>

                {/* SDLC for first Item */}
                <div className="hidden md:block md:w-[48%] relative">
                  {index === 0 && <SDLCAnimation />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
