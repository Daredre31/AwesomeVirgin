import React from 'react';
import { useState, useEffect } from 'react';

const sections = ['home','about','skills','projects','contact'];

export default function Navbar() {
  const [active, setActive]   = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]       = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${scrolled ? 'bg-cyber-dark/95 border-b border-cyber-border backdrop-blur-sm' : 'bg-transparent'}`}>

      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-14">

        {/* Logo */}
        <button onClick={() => scrollTo('home')} className="bg-transparent border-none cursor-pointer">
          <span className="font-display text-cyber-green text-lg shadow-glow-sm">
            &gt; <span className="text-cyber-text">Awesome</span>
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-6 items-center">
          {sections.map(s => (
            <button key={s} onClick={() => scrollTo(s)}
              className={`bg-transparent border-none cursor-pointer font-mono text-xs uppercase tracking-widest transition-colors duration-200
                ${active === s ? 'text-cyber-green shadow-glow-sm' : 'text-cyber-text hover:text-cyber-green'}`}>
              {s}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden bg-transparent border-none cursor-pointer flex flex-col gap-1">
          <span className={`block w-5 h-0.5 bg-cyber-green transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}/>
          <span className={`block w-5 h-0.5 bg-cyber-green transition-all duration-300 ${open ? 'opacity-0' : ''}`}/>
          <span className={`block w-5 h-0.5 bg-cyber-green transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}/>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cyber-dark/98 border-t border-cyber-border px-6 py-4 flex flex-col gap-4">
          {sections.map(s => (
            <button key={s} onClick={() => scrollTo(s)}
              className={`bg-transparent border-none cursor-pointer font-mono text-xs uppercase tracking-widest text-left transition-colors duration-200
                ${active === s ? 'text-cyber-green' : 'text-cyber-text'}`}>
              &gt; {s}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
