'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Code2, ArrowUp } from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const socials = [
  { href: 'https://github.com/rohithjagan', Icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/rohithjagan', Icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/rohithjagan2006', Icon: Instagram, label: 'Instagram' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="container-max px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center md:items-start gap-3"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <Code2 size={13} className="text-white" />
              </div>
              <span className="font-display font-bold text-base text-white">
                Rohith<span className="text-violet-400">.</span>
              </span>
            </div>
            <p className="text-xs text-white/35 text-center md:text-left max-w-48">
              Building remarkable digital experiences, one commit at a time.
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-white/40 hover:text-violet-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {socials.map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-violet-400 transition-colors border border-white/6"
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 mb-6 h-px bg-white/5" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Rohith Jagan. Crafted with ♥ using Next.js &amp; Tailwind.
          </p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-violet-400 transition-colors border border-white/6"
          >
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
