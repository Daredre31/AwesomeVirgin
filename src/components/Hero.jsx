import React from 'react';
import { useEffect, useState } from 'react';

const roles = ['Cybersecurity Analyst', 'Ethical Hacker', 'Penetration Tester', 'Security Researcher'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    let t;
    if (!deleting && displayed.length < role.length)
      t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
    else if (!deleting && displayed.length === role.length)
      t = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIndex]);

  const [cols] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      chars: Array.from({ length: 15 }, () => String.fromCharCode(0x30A0 + Math.random() * 96)),
      left:  `${Math.random() * 100}%`,
      delay: Math.random() * 3,
      dur:   3 + Math.random() * 4,
    }))
  );

  return (
    <section id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cyber-dark">

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,255,65,0.04)_0%,transparent_60%)] pointer-events-none" />

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,255,65,0.03) 1px,transparent 1px),
                            linear-gradient(90deg,rgba(0,255,65,0.03) 1px,transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

      {/* Matrix rain */}
      <div className="absolute inset-0 overflow-hidden opacity-15 pointer-events-none">
        {cols.map(col => (
          <div key={col.id}
            className="absolute top-0 font-display text-cyber-green text-xs leading-snug animate-matrixFall"
            style={{ left: col.left, animationDuration: `${col.dur}s`, animationDelay: `${col.delay}s` }}>
            {col.chars.map((c, i) => <div key={i}>{c}</div>)}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">

        {/* Status pill */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1 border border-cyber-border bg-cyber-green/5 animate-fadeInUp">
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-green shadow-glow-sm" />
          <span className="font-mono text-xxs tracking-widest text-cyber-dim uppercase">Systems Online</span>
        </div>

        {/* Name */}
        <h1 className="font-display text-5xl md:text-7xl text-cyber-green shadow-glow mb-2 animate-fadeInUp hover:animate-glitch cursor-default">
          AweSome_Virgin
        </h1>

        {/* Typewriter */}
        <div className="h-10 flex items-center justify-center mb-6 animate-fadeInUp">
          <span className="font-display text-xl md:text-2xl text-cyber-text">
            &gt; {displayed}
            <span className="text-cyber-green animate-blink">█</span>
          </span>
        </div>

        {/* Bio */}
        <p className="font-mono text-sm text-cyber-faint leading-relaxed max-w-lg mx-auto mb-10 animate-fadeInUp">
          I break things to understand how they work — then build defenses that hold.<br />
          Focused on Red &amp; Blue Team ops, threat hunting, and resilient systems.
        </p>

        {/* Skill badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 animate-fadeInUp">
          {['Network Security','SIEM / Splunk','Penetration Testing','Incident Response','Malware Analysis','Python / Bash'].map(s => (
            <span key={s}
              className="font-mono text-xxs uppercase tracking-wider px-2 py-0.5 border border-cyber-dim text-cyber-green bg-cyber-green/5">
              {s}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center animate-fadeInUp">
          {[
            { label: 'GitHub',      icon: '⌥', href: 'https://github.com/Ogunlade-Sunday-Opeyemi',   fill: false },
            { label: 'LinkedIn',    icon: '⌘', href: 'https://www.linkedin.com/in/sunday-ogunlade-6828743b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios', fill: false },
            
          ].map(({ label, icon, href, fill }) => (
            <a key={label} href={href} target={fill ? '_self' : '_blank'} rel="noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs uppercase tracking-widest
                transition-all duration-200 no-underline
                ${fill
                  ? 'bg-cyber-green text-cyber-dark border border-cyber-green shadow-glow-md hover:shadow-glow-lg hover:-translate-y-px'
                  : 'bg-transparent text-cyber-green border border-cyber-dim hover:bg-cyber-green/10 hover:shadow-glow-md'
                }`}>
              <span>{icon}</span> {label}
            </a>
          ))}
          <a href="src/assets/Ogunlade_Sunday_CV.pdf" download className="inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs uppercase tracking-widest transition-all duration-200 no-underline bg-cyber-green text-cyber-dark border border-cyber-green shadow-glow-md hover:shadow-glow-lg hover:-translate-y-px">
            <span>↓</span> Resume.pdf
          </a>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex flex-col items-center gap-2 opacity-40">
          <span className="font-mono text-xxs tracking-widest uppercase">scroll to explore</span>
          <div className="w-px h-10 bg-gradient-to-b from-cyber-green to-transparent" />
        </div>
      </div>
    </section>
  );
}
