'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, Download, MapPin, Briefcase } from 'lucide-react';

const facts = [
  { icon: MapPin, label: 'Chennai, TN' },
  { icon: Briefcase, label: '2+ Years Experience' },
  { icon: Mail, label: 'rohithjagan25@gmail.com' },
];

const socials = [
  { href: 'https://github.com/rohithjagan', Icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/rohithjagan', Icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/rohithjagan2006', Icon: Instagram, label: 'Instagram' },
];

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-violet-700/10 blur-3xl pointer-events-none" />

      <div className="container-max">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Avatar / visual side */}
          <motion.div variants={childVariants} className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-600/40 to-indigo-600/40 blur-xl" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl glass overflow-hidden border border-white/10">
                <div className="w-full h-full bg-gradient-to-br from-violet-900/60 to-indigo-900/60 flex items-center justify-center">
                  <span className="font-display font-bold text-8xl text-white/20 select-none">
                    RJ
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-violet-500/20 blur-lg" />
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-6 top-8 glass rounded-xl px-4 py-3 border border-white/10 shadow-xl"
              >
                <p className="font-display font-bold text-2xl text-violet-400">9+</p>
                <p className="text-xs text-white/50">Projects Built</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-6 bottom-8 glass rounded-xl px-4 py-3 border border-white/10 shadow-xl"
              >
                <p className="font-display font-bold text-2xl text-indigo-400">2+</p>
                <p className="text-xs text-white/50">Years Exp.</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div variants={childVariants} className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">
                About Me
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
                Passionate about{' '}
                <span className="gradient-text">craft &amp; code</span>
              </h2>
            </div>

            <p className="text-white/60 leading-relaxed text-base">
              Driven software engineer passionate about building scalable, high-impact products
              and solving complex problems through clean, efficient technology solutions.
              Experienced in full-stack development, cloud computing, AI-driven applications,
              system design, and modern software engineering practices, with expertise in
              technologies such as React, Node.js, Python, TypeScript, Docker, Kubernetes,
              and modern databases.
            </p>
            <p className="text-white/60 leading-relaxed text-base">
              Strong focus on performance, innovation, and user experience, with a constant
              drive to explore emerging technologies, contribute to impactful projects, and
              build products that create real-world value.
            </p>

            <div className="flex flex-wrap gap-3">
              {facts.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-white/60 border border-white/8"
                >
                  <Icon size={14} className="text-violet-400" />
                  {label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-2">
              <motion.a
                href="https://drive.google.com/file/d/1WCZ4WZckYOLgE_Dscy6ydxXf2VIUN1Tc/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(124,58,237,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm transition-all"
              >
                <Download size={15} /> Download CV
              </motion.a>

              <div className="flex items-center gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/50 hover:text-violet-400 transition-colors"
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
