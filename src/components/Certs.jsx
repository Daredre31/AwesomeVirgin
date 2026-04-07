// const certs = [
//   { name: 'CompTIA Security+',           org: 'CompTIA',        status: 'EARNED',      year: '2022', icon: '🛡', id: 'COMP001-XXXX', desc: 'Foundational cert covering threats, cryptography, network security, and compliance.' },
//   { name: 'Google Cybersecurity Cert',   org: 'Google/Coursera',status: 'EARNED',      year: '2023', icon: '◈', id: 'GOOGLE-XXXX',  desc: 'Eight-course professional certificate covering Linux, Python, SIEM, and IDS.' },
//   { name: 'eJPT — eLearnSecurity',       org: 'INE Security',   status: 'EARNED',      year: '2024', icon: '⚔', id: 'eJPT-XXXX',   desc: 'Hands-on junior pentester cert. 72-hour practical exam on live systems.' },
//   { name: 'Certified Ethical Hacker',    org: 'EC-Council',     status: 'IN PROGRESS', year: '2025', icon: '⌬', id: '—',            desc: 'Industry-recognized cert covering 20 attack modules and countermeasures.' },
//   { name: 'OSCP — Offensive Security',   org: 'OffSec',         status: 'TARGET',      year: '2025', icon: '◎', id: '—',            desc: 'The gold standard in pentesting. 24-hour practical exam. My biggest goal.' },
//   { name: 'TryHackMe — Top 5%',          org: 'TryHackMe',      status: 'ACTIVE',      year: '2024', icon: '⬡', id: 'THM-XXXX',    desc: 'Ranked in global Top 5%. Completed 200+ rooms across Red, Blue, and CTF.' },
// ];

// const statusClass = {
//   EARNED:      'bg-cyber-green/10 border-cyber-dim/30 text-cyber-green',
//   'IN PROGRESS':'bg-yellow-500/10  border-yellow-500/30 text-yellow-400',
//   TARGET:      'bg-red-500/10     border-red-500/20    text-red-400',
//   ACTIVE:      'bg-blue-500/10    border-blue-500/30   text-blue-400',
// };

// const roadmap = [
//   { label: 'Security+',    done: true  },
//   { label: 'Google Cert',  done: true  },
//   { label: 'eJPT',         done: true  },
//   { label: 'CEH (active)', done: false, active: true },
//   { label: 'OSCP (target)',done: false },
// ];

// export default function Certs() {
//   return (
//     <section id="certs" className="py-24 px-6 max-w-6xl mx-auto">
//       <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4">// 06. certifications</span>
//       <h2 className="font-display text-2xl text-cyber-green shadow-glow-sm mb-12">Credentials</h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//         {certs.map((c, i) => (
//           <div key={i}
//             className="bg-cyber-card border border-cyber-border relative p-6 transition-all duration-200
//               hover:-translate-y-0.5 cursor-default group">
//             <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyber-border group-hover:bg-cyber-dim transition-colors duration-200" />

//             <div className="flex justify-between items-start mb-4">
//               <span className="text-2xl">{c.icon}</span>
//               <span className={`font-mono text-xxs px-2 py-0.5 border tracking-widest ${statusClass[c.status]}`}>{c.status}</span>
//             </div>

//             <h3 className="font-display text-sm text-cyber-text mb-1 leading-snug">{c.name}</h3>
//             <span className="font-mono text-xs text-cyber-dim block mb-3">{c.org} · {c.year}</span>
//             <p className="font-mono text-xs text-cyber-faint leading-relaxed">{c.desc}</p>

//             {c.id !== '—' && (
//               <div className="mt-4 pt-3 border-t border-cyber-border font-display text-xxs text-cyber-muted">
//                 ID: {c.id}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Roadmap */}
//       <div className="mt-10 bg-cyber-card border border-cyber-border relative p-7">
//         <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />
//         <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-5">// certification roadmap</span>

//         <div className="flex flex-wrap items-center gap-0">
//           {roadmap.map((step, i, arr) => (
//             <div key={step.label} className="flex items-center">
//               <span className={`font-mono text-xs px-3 py-2 border
//                 ${step.done
//                   ? 'bg-cyber-green/10 border-cyber-dim/30 text-cyber-green'
//                   : step.active
//                     ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
//                     : 'bg-red-500/5 border-red-500/20 text-red-400'
//                 }`}>
//                 {step.label}
//               </span>
//               {i < arr.length - 1 && <div className="w-6 h-px bg-cyber-border flex-shrink-0" />}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
