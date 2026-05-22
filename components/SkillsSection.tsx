'use client';

import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'Core Engineering',
    color: 'from-violet-500/20 to-violet-600/10 border-violet-500/20',
    dotColor: 'bg-violet-400',
    skills: [
      'Data Structures & Algorithms',
      'System Design',
      'Object-Oriented Programming',
      'Design Patterns',
      'Distributed Systems',
      'Multithreading & Concurrency',
      'RESTful APIs',
      'Microservices Architecture',
    ],
  },
  {
    category: 'Frontend Development',
    color: 'from-indigo-500/20 to-indigo-600/10 border-indigo-500/20',
    dotColor: 'bg-indigo-400',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HTML5 & CSS3',
      'Redux / Zustand',
      'Framer Motion',
    ],
  },
  {
    category: 'Backend & Cloud',
    color: 'from-purple-500/20 to-purple-600/10 border-purple-500/20',
    dotColor: 'bg-purple-400',
    skills: [
      'Node.js',
      'Express.js',
      'Python',
      'Java',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'Kubernetes',
      'AWS / Google Cloud',
      'CI/CD Pipelines',
    ],
  },
  {
    category: 'AI, DevOps & Modern Tech',
    color: 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
    dotColor: 'bg-blue-400',
    skills: [
      'AI & Machine Learning',
      'Generative AI & LLMs',
      'Git & GitHub',
      'Linux',
      'Firebase',
      'GraphQL',
      'WebSockets',
      'Blockchain & Smart Contracts',
      'TensorFlow / PyTorch',
      'Terraform & IaC',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-indigo-700/10 blur-3xl pointer-events-none" />

      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">
            What I Know
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              whileHover={{ y: -4, scale: 1.01 }}
              className={`glass rounded-2xl p-6 border bg-gradient-to-br ${group.color} transition-all duration-300 hover:glow-sm`}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className={`w-2.5 h-2.5 rounded-full ${group.dotColor}`} />
                <h3 className="font-display font-semibold text-sm text-white/80 uppercase tracking-wider">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08 }}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 border border-white/8 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/15 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
