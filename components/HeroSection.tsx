'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Instagram, Download, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const roles = [
  'Full Stack Developer',
  'AI & ML Engineer',
  'Blockchain Developer',
  'Software Engineer',
];

function Typewriter({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const target = texts[index];

    const tick = () => {
      if (!deleting) {
        if (displayed.length < target.length) {
          setDisplayed(target.slice(0, displayed.length + 1));
        } else {
          timeout = setTimeout(() => setDeleting(true), 2000);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(displayed.slice(0, -1));
        } else {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % texts.length);
        }
      }
    };

    const speed = deleting ? 40 : 80;
    timeout = setTimeout(tick, speed);

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, texts]);

  return (
    <span className="gradient-text font-display font-bold">
      {displayed}
      <span className="animate-pulse text-violet-400">|</span>
    </span>
  );
}

function Orb({ className }: { className: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
    />
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <Orb className="w-[500px] h-[500px] bg-violet-600 -top-32 -left-32" />
      <Orb className="w-[400px] h-[400px] bg-indigo-600 top-1/2 -right-40" />
      <Orb className="w-[300px] h-[300px] bg-purple-700 bottom-0 left-1/3" />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-max section-padding w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-6"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-violet-300 border border-violet-500/20">
              <Sparkles size={14} />
              Available for work
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-tight"
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text">Rohith Jagan</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="text-2xl md:text-3xl text-white/50 h-10"
          >
            <Typewriter texts={roles} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base md:text-lg text-white/50 leading-relaxed"
          >
            I build scalable, high-performance software systems and intelligent digital
            experiences that combine clean architecture, modern technologies, and
            exceptional user-centric design.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mt-2">
            <motion.button
              onClick={() => {
                const el = document.querySelector('#projects');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(124,58,237,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg transition-all"
            >
              View Projects
            </motion.button>
            <motion.a
              href="https://drive.google.com/file/d/1WCZ4WZckYOLgE_Dscy6ydxXf2VIUN1Tc/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 rounded-xl font-semibold glass text-white border border-white/10 hover:border-violet-500/30 transition-all flex items-center gap-2"
            >
              <Download size={16} />
              Download CV
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-3 mt-2">
            {[
              { href: 'https://github.com/rohithjagan', Icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/rohithjagan', Icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://www.instagram.com/rohithjagan2006', Icon: Instagram, label: 'Instagram' },
            ].map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/50 hover:text-violet-400 hover:border-violet-500/30 transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center gap-2 text-white/30 text-xs"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span>Scroll down</span>
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
