'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';

const projects = [
  {
    title: 'AI Code Review Assistant',
    description:
      'An AI-powered GitHub code review assistant that delivers intelligent, context-aware feedback on pull requests, enhancing code quality, security, and maintainability in real time.',
    tags: ['Python & Flask', 'Google Gemini AI', 'GitHub REST API', 'Tailwind CSS', 'Chart.js'],
    github: 'https://github.com/rohithjagan/code-review-ai.git',
    live: '#',
    featured: false,
    gradient: 'from-violet-600/20 to-indigo-600/20',
    border: 'hover:border-violet-500/30',
  },
  {
    title: 'Pneumonia Detection from Chest X-Rays',
    description:
      'An AI-powered deep learning system that detects pneumonia from chest X-ray images using a lightweight CNN with advanced image enhancement for fast and accurate medical screening.',
    tags: ['TensorFlow', 'OpenCV', 'FastAPI', 'React'],
    github: 'https://github.com/rohithjagan/PulmoSight.git',
    live: '#',
    featured: false,
    gradient: 'from-indigo-600/20 to-blue-600/20',
    border: 'hover:border-indigo-500/30',
  },
  {
    title: 'Blockchain-Based Voting System',
    description:
      'A secure and transparent blockchain-based voting dApp built on the Polygon Amoy testnet using Solidity and React, enabling tamper-proof one-person-one-vote elections with MetaMask integration and real-time results.',
    tags: ['Solidity', 'Polygon Amoy Testnet', 'React', 'MetaMask'],
    github: 'https://github.com/rohithjagan/voting-dapp.git',
    live: '#',
    featured: false,
    gradient: 'from-purple-600/20 to-violet-600/20',
    border: 'hover:border-purple-500/30',
  },
  {
    title: 'Attendance CIT',
    description:
      'An intelligent attendance management system designed to streamline student attendance tracking, reporting, and administration for educational institutions using a modern full-stack web architecture.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/rohithjagan/attendance_cit.git',
    live: '#',
    featured: true,
    gradient: 'from-blue-600/20 to-indigo-600/20',
    border: 'hover:border-blue-500/30',
  },
  {
    title: 'WattSwap',
    description:
      'An AI-powered blockchain-based energy trading platform that enables secure peer-to-peer exchange of renewable energy using real-time analytics, smart contracts, and predictive intelligence.',
    tags: ['React', 'Node.js', 'MongoDB', 'Solidity'],
    github: 'https://github.com/rohithjagan/wattswap.git',
    live: '#',
    featured: true,
    gradient: 'from-violet-600/20 to-purple-600/20',
    border: 'hover:border-violet-500/30',
  },
  {
    title: 'TruthLens AI',
    description:
      'An AI-powered deepfake detection platform that analyzes videos, images, and audio to accurately identify whether media is real or AI-generated, ensuring digital content authenticity.',
    tags: ['Python', 'Gradio', 'MTCNN', 'ResNet'],
    github: '#',
    live: '#',
    featured: true,
    gradient: 'from-indigo-600/20 to-violet-600/20',
    border: 'hover:border-indigo-500/30',
  },
  {
    title: 'Trust Website',
    description:
      'A modern and user-friendly trust management website inspired by the Agaram Foundation platform, designed to showcase initiatives, donations, events, and community impact.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: '#',
    live: '#',
    featured: true,
    gradient: 'from-blue-600/20 to-purple-600/20',
    border: 'hover:border-blue-500/30',
  },
  {
    title: 'SmartBudget Tracker',
    description:
      'A full-stack personal finance management app with real-time expense tracking, AI-driven spending insights, and interactive budgeting dashboards.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'OpenAI API'],
    github: '#',
    live: '#',
    featured: false,
    gradient: 'from-violet-600/20 to-indigo-600/20',
    border: 'hover:border-violet-500/30',
  },
  {
    title: 'DevCollab Hub',
    description:
      'A real-time collaborative development workspace with live code sharing, in-browser code execution, GitHub integration, and team chat powered by WebSockets.',
    tags: ['React', 'Socket.io', 'Node.js', 'Docker'],
    github: '#',
    live: '#',
    featured: false,
    gradient: 'from-purple-600/20 to-blue-600/20',
    border: 'hover:border-purple-500/30',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-96 h-96 rounded-full bg-violet-700/8 blur-3xl pointer-events-none" />

      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">
            My Work
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto">
            A selection of projects I&apos;ve built — ranging from scalable full-stack applications
            to modern software solutions focused on performance, usability, and real-world impact.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className={`relative group glass rounded-2xl p-6 border border-white/8 bg-gradient-to-br ${project.gradient} ${project.border} transition-all duration-300`}
            >
              {project.featured && (
                <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/20">
                  <Star size={9} /> Featured
                </span>
              )}

              <h3 className="font-display font-bold text-lg text-white mb-2 pr-16">
                {project.title}
              </h3>
              <p className="text-sm text-white/55 leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/5 border border-white/8 text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-auto">
                {project.github !== '#' ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors"
                  >
                    <Github size={15} /> Code
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm text-white/25 cursor-default">
                    <Github size={15} /> Code
                  </span>
                )}
                {project.live !== '#' ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm text-white/25 cursor-default">
                    <ExternalLink size={15} /> Live Demo
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
