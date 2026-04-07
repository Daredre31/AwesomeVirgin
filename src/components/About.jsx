import React from 'react';
import { useEffect, useRef, useState } from 'react';

const timeline = [
  { year: '2017-2019', event: 'National Diploma (ND) , computer science , federal polytechnic , Ado Ekiti, Nigeria.' },
  { year: '2020-2022', event: 'Higher National Diploma (HND) , computer science , federal polytechnic , Ado Ekiti, Nigeria.' },
  { year: '2025-2026', event: '   Cyber security and Ethical hacking(completed) Appclick ict academy , ibadan , Nigeria' },
];

const traits = [
  { icon: '◈', label: 'Mindset', val: 'Attacker-first thinking' },
  { icon: '◉', label: 'Focus',   val: 'Red & Blue Team / Cloud Sec' },
  { icon: '◎', label: 'Drive',   val: 'Curiosity + relentless persistence' },
];

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left — bio */}
        <div>
          <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4"> about_me</span>

          <div className="flex flex-col gap-4 font-mono text-sm text-black leading-relaxed">
            <p>
             Aspiring Cybersecurity Analyst with practical experience in network security, ethical hacking, and system troubleshooting. Adept at identifying vulnerabilities, analyzing security threats, and implementing foundational penetration testing techniques using industry tools. Passionate about safeguarding digital assets and continuously developing skills in cybersecurity operations and threat mitigation.
            </p>
            
            <p>
              My interest spans <span className="text-red-400">Red Team</span> (finding cracks before
              the adversary does) and <span className="text-blue-400">Blue Team</span> (detecting,
              responding, hardening). The best defenders think like attackers.
            </p>
          </div>

          {/* Traits */}
          <div className="mt-4 flex flex-col gap-2">
            {traits.map(t => (
              <div key={t.label}
                className="flex items-center gap-3 px-4 py-2.5 border border-cyber-border bg-cyber-green/[0.02]">
                <span className="text-cyber-green">{t.icon}</span>
                <span className="font-mono text-xxs text-cyber-dim uppercase tracking-wider w-16">{t.label}</span>
                <span className="font-mono text-xs text-black">{t.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — timeline */}
        <div>
          <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4"> journey.log</span>

          <div className="relative pl-6">
            {/* Vertical line */}
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-dim to-transparent" />

            {timeline.map((t, i) => (
              <div key={i}
                className={`relative mb-7 transition-all duration-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                style={{ transitionDelay: `${i * 0.1}s` }}>

                {/* Diamond dot */}
                <div className="absolute -left-[21px] top-1 w-2 h-2 border border-cyber-green bg-cyber-dark rotate-45" />

                <div className="flex gap-4 items-start">
                  <span className="font-display text-cyber-green text-xs whitespace-nowrap min-w-[36px]">{t.year}</span>
                  <span className="font-mono text-xs text-black leading-relaxed">{t.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
