// const writeups = [
//   {
//     platform: 'TryHackMe', badge: 'THM', color: 'text-red-400 border-red-500/30 bg-red-500/10',
//     title: 'How I Detected a Brute-Force Attack in Real Time',
//     tags: ['Blue Team','SIEM','Windows Logs'], difficulty: 'Medium', date: 'Nov 2024',
//     excerpt: 'Walking through a live Splunk alert — 4625 events spiking, correlating source IPs, and tracing lateral movement before it reached the DC.',
//     thinking: "The key insight: attackers randomize timing but can't hide pattern density. 47 fails in 90 seconds from one host = game over.",
//   },
//   {
//     platform: 'HackTheBox', badge: 'HTB', color: 'text-cyber-green border-cyber-dim/30 bg-cyber-green/10',
//     title: 'HTB: Lame — From Anonymous SMB to Root',
//     tags: ['Red Team','SMB','Metasploit'], difficulty: 'Easy', date: 'Oct 2024',
//     excerpt: "Lame is a classic — but I took the manual route. Enumerating SMB shares, identifying Samba 3.0.20 distcc backdoor, and achieving RCE.",
//     thinking: "Resist the urge to run Metasploit first. Manual enumeration builds muscle memory. Found anonymous access immediately via smbclient.",
//   },
//   {
//     platform: 'Incident Response', badge: 'IR', color: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
//     title: 'Simulated Ransomware: Detection to Containment',
//     tags: ['IR','Forensics','Blue Team'], difficulty: 'Hard', date: 'Sep 2024',
//     excerpt: 'Tabletop exercise: WannaCry-like behavior in a simulated network. Full IR lifecycle — identification → containment → eradication → lessons learned.',
//     thinking: 'Containment first, forensics second. The instinct to investigate before isolating is what lets ransomware propagate.',
//   },
//   {
//     platform: 'Research', badge: 'RE', color: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
//     title: "Anatomy of a Phishing Kit — Inside the Attacker's Toolbox",
//     tags: ['Social Eng.','Analysis','OSINT'], difficulty: 'Medium', date: 'Aug 2024',
//     excerpt: 'Dissecting a real phishing kit sourced from GitHub (legally). HTML/JS analysis, credential harvester, automated forwarding to Telegram bot.',
//     thinking: 'The sophistication surprised me — geofencing, bot detection, even a redirect to mask the capture. Focus on the redirect pattern for detection.',
//   },
// ];

// const diffColor = { Easy: 'text-cyber-green', Medium: 'text-orange-400', Hard: 'text-red-400' };

// export default function Writeups() {
//   return (
//     <section id="writeups" className="py-24 px-6 bg-cyber-green/[0.01]">
//       <div className="max-w-6xl mx-auto">
//         <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4">// 05. writeups.log</span>
//         <h2 className="font-display text-2xl text-cyber-green shadow-glow-sm mb-3">Case Studies</h2>
//         <p className="font-mono text-xs text-cyber-faint mb-12">Showing my thinking, not just results. The analysis matters more than the flag.</p>

//         <div className="flex flex-col gap-5">
//           {writeups.map((w, i) => (
//             <div key={i} className="bg-cyber-card border border-cyber-border relative grid grid-cols-1 sm:grid-cols-[80px_1fr] gap-6 p-7">
//               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />

//               {/* Badge */}
//               <div className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-2 pt-1">
//                 <div className={`w-12 h-12 flex items-center justify-center border font-display text-xxs font-bold ${w.color}`}>
//                   {w.badge}
//                 </div>
//                 <span className="font-mono text-xxs text-cyber-muted">{w.date}</span>
//               </div>

//               {/* Content */}
//               <div>
//                 <div className="flex flex-wrap gap-1.5 items-center mb-3">
//                   <span className={`font-mono text-xxs px-2 py-0.5 border ${w.color} tracking-wider`}>{w.platform}</span>
//                   <span className={`font-mono text-xxs ${diffColor[w.difficulty]} border border-current/30 bg-current/5 px-2 py-0.5 tracking-wider`}>{w.difficulty}</span>
//                   {w.tags.map(t => (
//                     <span key={t} className="font-mono text-xxs px-2 py-0.5 border border-cyber-border text-cyber-dim uppercase tracking-wider">{t}</span>
//                   ))}
//                 </div>

//                 <h3 className="font-display text-sm text-cyber-text mb-2 leading-snug">{w.title}</h3>
//                 <p className="font-mono text-xs text-cyber-faint leading-relaxed mb-3">{w.excerpt}</p>

//                 <div className="border-l-2 border-cyber-dim pl-4">
//                   <span className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1">// analyst thinking</span>
//                   <p className="font-mono text-xs text-cyber-faint leading-relaxed italic">"{w.thinking}"</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
