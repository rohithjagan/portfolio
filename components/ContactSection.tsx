'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail, Send, CheckCircle } from 'lucide-react';

const socials = [
  { href: 'https://github.com/rohithjagan', Icon: Github, label: 'GitHub', handle: '@rohithjagan' },
  { href: 'https://www.linkedin.com/in/rohithjagan', Icon: Linkedin, label: 'LinkedIn', handle: 'in/rohithjagan' },
  { href: 'https://www.instagram.com/rohithjagan2006', Icon: Instagram, label: 'Instagram', handle: '@rohithjagan2006' },
  { href: 'mailto:rohithjagan25@gmail.com', Icon: Mail, label: 'Email', handle: 'rohithjagan25@gmail.com' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '22a6bafb-2a48-4987-8bdf-842a8fce542b', // User needs to replace this
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New Contact from ${form.name}`,
          from_name: 'Rohith Portfolio',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[500px] h-64 rounded-full bg-violet-700/10 blur-3xl pointer-events-none" />

      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-violet-400 uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 border border-violet-500/20 flex flex-col items-center justify-center gap-4 h-full text-center"
              >
                <div className="w-16 h-16 rounded-full bg-violet-500/20 flex items-center justify-center">
                  <CheckCircle size={32} className="text-violet-400" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">Message Sent!</h3>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out! I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                  className="mt-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                >
                  Send another message →
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-8 border border-white/8 flex flex-col gap-5"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 transition-all resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(124,58,237,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-sm shadow-lg transition-all disabled:opacity-60"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center gap-6"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">Connect with me</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Whether it&apos;s a full-time role, a freelance project, or just a chat about
                tech — my inbox is always open.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {socials.map(({ href, Icon, label, handle }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.45 }}
                  whileHover={{ x: 6 }}
                  className="group flex items-center gap-4 glass rounded-xl px-5 py-4 border border-white/8 hover:border-violet-500/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/25 transition-colors shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="text-xs text-white/40">{handle}</p>
                  </div>
                  <span className="ml-auto text-white/20 group-hover:text-violet-400 transition-colors text-sm">→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
