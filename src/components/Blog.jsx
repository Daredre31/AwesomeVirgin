// import React from "react";
// const posts = [
//   {
//     id: '001', date: 'Dec 2024', readTime: '8 min',
//     tags: ['Web Security','SQLi','Beginner'],
//     title: 'How SQL Injection Actually Works (No Sugarcoating)',
//     excerpt: "Everyone says 'sanitize your inputs' but nobody explains why single quotes break databases. Let's walk through the mechanics — from tautology attacks to UNION-based extraction.",
//     code: `SELECT * FROM users WHERE username='$input';\n-- Input: ' OR '1'='1\n-- Result: All rows returned. Auth bypassed.`,
//     tldr: "The vulnerability isn't stupidity — it's the SQL parser treating data as commands.",
//   },
//   {
//     id: '002', date: 'Nov 2024', readTime: '10 min',
//     tags: ['Recon','Nmap','Tools'],
//     title: 'Nmap: Beyond the Basics',
//     excerpt: "Most tutorials stop at nmap -sV. Here's how I actually use Nmap in assessments — service fingerprinting, NSE scripts, timing tricks, and evading noisy scans.",
//     code: `# Stealthy service version scan\nnmap -sS -sV -T2 --version-intensity 5 \\\n     --script=banner,http-headers \\\n     -oA output 192.168.1.0/24`,
//     tldr: "Always scan with -oA. You'll reference output files two days later and be glad you did.",
//   },
//   {
//     id: '003', date: 'Oct 2024', readTime: '6 min',
//     tags: ['PenTest','Findings','Defense'],
//     title: 'Top 5 Vulnerabilities I See in Every Pentest',
//     excerpt: 'After dozens of lab environments and real engagements, five findings keep appearing. SMB misconfig. Default creds. Unpatched CVEs. Weak AD. Missing TLS.',
//     code: `// Recurring findings by frequency:\n1. Default credentials (admin:admin, 40%)\n2. SMB signing disabled\n3. Outdated SSL/TLS (SSLv3, TLS 1.0)\n4. Kerberoastable service accounts\n5. Exposed internal APIs`,
//     tldr: "Fix #1 first. Always. Default credentials are embarrassing to exploit — and even more embarrassing to explain.",
//   },
//   {
//     id: '004', date: 'Sep 2024', readTime: '12 min',
//     tags: ['Threat Intel','ATT&CK','Blue Team'],
//     title: "Understanding MITRE ATT&CK: A Practitioner's Map",
//     excerpt: "ATT&CK isn't a checklist — it's a language. Here's how I use it to map detections, prioritize hunting hypotheses, and communicate risk.",
//     code: `// T1078 — Valid Accounts detection:\nindex=wineventlog EventCode=4624\nLogonType=3\n| stats count by Account_Name, src_ip\n| where count > 20`,
//     tldr: "Map every detection rule to an ATT&CK technique. It transforms reactive alerts into a coherent defense posture.",
//   },
// ];

// export default function Blog() {
//   return (
//     <section id="blog" className="py-24 px-6 max-w-6xl mx-auto">
//       <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4">// 08. blog.feed</span>
//       <h2 className="font-display text-2xl text-cyber-green shadow-glow-sm mb-3">Knowledge Base</h2>
//       <p className="font-mono text-xs text-cyber-faint mb-12">Writing to teach — because if you can't explain it clearly, you don't fully understand it.</p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {posts.map(p => (
//           <div key={p.id}
//             className="bg-cyber-card border border-cyber-border relative flex flex-col gap-4 p-7
//               cursor-pointer transition-all duration-200 hover:border-cyber-dim group">
//             <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />

//             {/* Meta */}
//             <div className="flex justify-between items-center">
//               <span className="font-display text-xxs text-cyber-muted">POST [{p.id}]</span>
//               <span className="font-mono text-xxs text-cyber-muted">{p.date} · {p.readTime} read</span>
//             </div>

//             {/* Tags */}
//             <div className="flex flex-wrap gap-1.5">
//               {p.tags.map(t => (
//                 <span key={t} className="font-mono text-xxs px-2 py-0.5 border border-cyber-border text-cyber-dim uppercase tracking-wider">{t}</span>
//               ))}
//             </div>

//             <h3 className="font-display text-sm text-cyber-text leading-snug group-hover:text-cyber-green transition-colors duration-200">{p.title}</h3>
//             <p className="font-mono text-xs text-cyber-faint leading-relaxed">{p.excerpt}</p>

//             {/* Code block */}
//             <div className="bg-black/40 border border-cyber-border p-4 overflow-auto">
//               <pre className="font-mono text-xxs text-cyber-green leading-relaxed whitespace-pre">{p.code}</pre>
//             </div>

//             {/* TL;DR */}
//             <div className="bg-cyber-green/[0.03] border border-cyber-green/10 px-4 py-3">
//               <span className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-1">// tldr</span>
//               <p className="font-mono text-xs text-cyber-faint italic leading-relaxed">{p.tldr}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
