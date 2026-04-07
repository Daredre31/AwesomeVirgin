import React from 'react';
import { useState } from 'react';

const links = [
  { label: 'Email',     value: 'ogunladezunday@gmail.com',  icon: '✉', href: 'mailto:ogunladezunday@gmail.com', accent: 'border-cyber-dim/40  text-cyber-green  bg-cyber-green/5'  },
  { label: 'LinkedIn',  value: '',  icon: '⌘', href: 'https://www.linkedin.com/in/sunday-ogunlade-6828743b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios',              accent: 'border-blue-500/40  text-blue-400     bg-blue-500/5'      },
  { label: 'GitHub',    value: '',icon: '⌥', href: 'https://github.com/Ogunlade-Sunday-Opeyemi',accent: 'border-purple-500/40 text-purple-400  bg-purple-500/5'    },
  
];

export default function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]   = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputCls = (field) =>
    `w-full  font-mono text-sm text-black px-4 py-3 outline-none
     transition-all duration-200 border rounded-md
     ${focused === field
       ? 'border-cyber-dim shadow-glow-sm'
       : 'border-cyber-border hover:border-cyber-muted'
     }`;

  return (
    <section id="contact" className="py-24 px-6 bg-cyber-green/[0.01]">
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4"> contact</span>
        <h2 className="font-display text-2xl text-cyber-green shadow-glow-sm mb-3">Get In Touch</h2>
        <p className="font-mono text-xs text-cyber-faint mb-14">Open to opportunities, collaborations, and interesting conversations about security.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Links */}
          <div>
          
            <div className="flex flex-col gap-3">
              {links.map(lk => (
                <a key={lk.label} href={lk.href} target="_blank" rel="noreferrer" className="no-underline group">
                  <div className={`bg-cyber-card border-l-2 border border-cyber-border rounded-md p-4 flex items-center gap-4
                    transition-all duration-200 ${lk.accent.split(' ')[0]}`}>
                    <span className={`text-lg text-white${lk.accent.split(' ')[1]}`}>{lk.icon}</span>
                    <div className="flex-1 min-w-0">
                      <span className={`font-display text-xs block mb-0.5 text-white   ${lk.accent.split(' ')[1]}`}>{lk.label}</span>
                      <span className="font-mono text-xs text-white truncate block">{lk.value}</span>
                    </div>
                    <span className="font-mono text-cyber-dim text-xs group-hover:text-cyber-green transition-colors duration-200">→</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="mt-5 bg-cyber-card border border-cyber-border rounded-md relative p-5">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-cyber-green shadow-glow-sm" />
                <span className="font-display text-sm text-cyber-green">Status: Available</span>
              </div>
              <p className="font-mono text-xs text-cyber-faint leading-relaxed">
                Open to <span className="text-cyber-text">freelance pentest engagements</span>,{' '}
                <span className="text-cyber-text">SOC analyst roles</span>, and{' '}
                <span className="text-cyber-text">CTF team collaborations</span>.
                Response time: &lt; 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-5"> send_message.</span>

            {sent ? (
              <div className="bg-cyber-card border border-cyber-dim/30 p-12 text-center">
                <div className="text-4xl mb-4">◈</div>
                <div className="font-display text-cyber-green text-lg mb-2">Message Transmitted</div>
                <p className="font-mono text-xs text-cyber-faint">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1.5">Name</label>
                    <input type="text" placeholder="Your name" required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                      className={inputCls('name')} />
                  </div>
                  <div>
                    <label className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1.5">Email</label>
                    <input type="email" placeholder="your@email.com" required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                      className={inputCls('email')} />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1.5">Subject</label>
                  <input type="text" placeholder="Pentest inquiry / Collaboration / ..."
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    onFocus={() => setFocused('subject')} onBlur={() => setFocused('')}
                    className={inputCls('subject')} />
                </div>

                <div>
                  <label className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1.5">Message</label>
                  <textarea placeholder="Describe your project, opportunity, or question..." required rows={6}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                    className={`${inputCls('message')} resize-y min-h-[140px]`} />
                </div>

                <button type="submit"
                  className="bg-cyber-green text-cyber-dark font-mono text-xs uppercase tracking-widest
                    py-3.5 px-8 border-none rounded-md cursor-pointer font-bold shadow-glow-md
                    transition-all duration-200 hover:shadow-glow-lg hover:-translate-y-px">
                   Transmit Message
                </button>
              </form>
            )}
          </div>
        </div>

        
      </div>
    </section>
  );
}
