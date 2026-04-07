import React from 'react';
import { useEffect, useRef, useState } from 'react';

const skillGroups = [
  {
    label: 'Technical Skills', icon: '⌬',
    items: [
      { name: 'TCP/IP & Networking', pct: 88 },
      { name: 'Linux Administration', pct: 85 },
      { name: 'Windows Security',    pct: 78 },
      { name: 'Ethical hacking',    pct: 82 },
      { name: 'Firewall & IDS/IPS',  pct: 75 },
    ],
  },
  {
    label: 'Security Tools', icon: '⚙',
    items: [
      { name: 'Wireshark',      pct: 90 },
      { name: 'cisco packet tracer', pct: 92 },
      { name: 'kali linux',     pct: 80 },
      { name: 'Splunk (SIEM)',  pct: 72 },
      ,
    ],
  },
  {
    label: 'soft skills', icon: '≺≻',
    items: [
      { name: 'communication skills ',      pct: 85 },
      { name: 'Team work and collaboration',        pct: 80 },
      { name: 'problem solving',  pct: 85 },
      { name: 'initiative and adaptability',  pct: 80 },
    ],
  },
];

const tools = ['Kali Linux','ParrotOS','Ubuntu Server','Windows Server 2022','Docker','VirtualBox','GDB','Ghidra','CyberChef','Volatility'];

function SkillBar({ name, pct, visible, delay }) {
  return (
    <div className="mb-9">
      <div className="flex justify-between mb-1.5">
        <span className="font-mono text-xs text-cyber-text">{name}</span>
        <span className="font-display text-xs text-cyber-dim">{pct}%</span>
      </div>
      <div className="h-px bg-cyber-border rounded overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyber-dim to-cyber-green shadow-glow-sm transition-all duration-1000 ease-out"
          style={{ width: visible ? `${pct}%` : '0%', transitionDelay: `${delay}s` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="py-24 px-6 bg-cyber-green/[0.012]">
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4"> skills_matrix</span>
        

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((g, gi) => (
            <div key={g.label} className="bg-cyber-card border border-cyber-border rounded-md relative p-7">
              {/* Top shimmer line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />

              <div className="flex items-center gap-2.5 mb-7 pb-4 border-b border-cyber-border">
                <span className="text-cyber-green">{g.icon}</span>
                <span className="font-display text-sm text-cyber-green">{g.label}</span>
              </div>

              {g.items.map((item, i) => (
                <SkillBar key={item.name} {...item} visible={visible} delay={gi * 0.1 + i * 0.08} />
              ))}
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="mt-12">
          <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-5"> platforms & utilities</span>
          <div className="flex flex-wrap gap-2.5">
            {tools.map(t => (
              <span key={t}
                className="font-mono text-xs text-black px-3 py-1.5 border border-cyber-border
                  cursor-default transition-all duration-200 rounded-md
                  hover:border-cyber-dim hover:text-cyber-green hover:bg-cyber-green/5">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
