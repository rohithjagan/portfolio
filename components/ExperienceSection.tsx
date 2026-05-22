'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Software Developer Trainee',
    company: 'Tech Community / College Projects',
    location: 'Chennai, India',
    period: 'Jun 2024 – Dec 2024',
    color: 'border-violet-500',
    dotColor: 'bg-violet-500',
    description:
      'Collaborated on full-stack development projects and strengthened problem-solving skills through competitive programming. Built responsive interfaces, optimized backend logic, and contributed to multiple academic and team-based projects.',
    skills: ['C++', 'Java', 'SQL', 'Git', 'JavaScript'],
  },
  {
    role: 'Blockchain & Web3 Developer',
    company: 'Personal & Hackathon Projects',
    location: 'Remote',
    period: 'Jan 2025 – Jun 2025',
    color: 'border-indigo-500',
    dotColor: 'bg-indigo-500',
    description:
      'Developed decentralized applications and blockchain-based systems including secure voting platforms and energy trading solutions. Integrated smart contracts, MetaMask authentication, and real-time transaction tracking.',
    skills: ['Solidity', 'Ethereum', 'React.js', 'Hardhat', 'Ethers.js'],
  },
  {
    role: 'AI & Machine Learning Project Developer',
    company: 'Freelance / Academic Projects',
    location: 'Remote',
    period: 'Jul 2025 – Dec 2025',
    color: 'border-purple-500',
    dotColor: 'bg-purple-500',
    description:
      'Built AI-powered applications including deepfake detection systems, smart PDF analyzers, and intelligent code review assistants. Worked on model training, preprocessing pipelines, and deployment workflows.',
    skills: ['Python', 'TensorFlow', 'OpenCV', 'Gradio', 'Scikit-learn'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'InnovateX Solutions',
    location: 'Chennai, India',
    period: 'Jan 2026 – Apr 2026',
    color: 'border-blue-500',
    dotColor: 'bg-blue-500',
    description:
      'Developed scalable full-stack web applications and REST APIs for internal business solutions. Improved frontend responsiveness, integrated database operations, and collaborated in agile development workflows.',
    skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Larsen & Toubro',
    location: 'Chennai, India',
    period: 'May 2026 – Jun 2026',
    color: 'border-violet-400',
    dotColor: 'bg-violet-400',
    description:
      'Worked on enterprise-level software solutions and contributed to developing internal web applications for process automation and workflow management. Collaborated with senior developers to optimize backend performance, improve UI responsiveness, and maintain scalable application modules.',
    skills: ['React.js', 'Node.js', 'MySQL', 'Git', 'JavaScript'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-violet-700/8 blur-3xl pointer-events-none" />

      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">
            My Journey
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-indigo-500/30 to-transparent md:left-8" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="relative pl-16 md:pl-20"
              >
                <div
                  className={`absolute left-4 top-1.5 w-4 h-4 rounded-full ${exp.dotColor} ring-4 ring-[#0a0a0f] md:left-6`}
                />

                <div
                  className={`glass rounded-2xl p-6 border border-white/8 border-l-2 ${exp.color} hover:glow-sm transition-all duration-300`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">
                        {exp.role}
                      </h3>
                      <p className="text-violet-400 font-medium text-sm">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-white/40 sm:text-right shrink-0">
                      <span className="flex items-center gap-1 sm:justify-end">
                        <Calendar size={11} /> {exp.period}
                      </span>
                      <span className="flex items-center gap-1 sm:justify-end">
                        <MapPin size={11} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-white/55 leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/5 border border-white/8 text-white/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
