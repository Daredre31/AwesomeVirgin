// import React from "react";
// const labSetup = [
//   { label: 'Hypervisor',  val: 'VMware Workstation Pro 17',              icon: '⬡' },
//   { label: 'Attacker OS', val: 'Kali Linux 2024.1',                      icon: '⚔' },
//   { label: 'Targets',     val: 'Metasploitable 2/3, DVWA, VulnHub boxes',icon: '◎' },
//   { label: 'Network',     val: 'Isolated NAT + Host-Only segments',       icon: '⌘' },
//   { label: 'SIEM',        val: 'Splunk Free (local)',                     icon: '◈' },
//   { label: 'Monitoring',  val: 'Sysmon + Wireshark captures',             icon: '⌬' },
//   { label: 'Hardware',    val: '32GB RAM · i7-10th · 2TB SSD',           icon: '▣' },
// ];

// const experiments = [
//   {
//     title: 'SMB Exploitation Lab', status: 'COMPLETE',
//     what: 'Replicated MS17-010 (EternalBlue) attack chain from recon to SYSTEM shell on patched vs unpatched Windows Server 2012.',
//     learned: 'Timing of SMB traffic in Wireshark reveals exploit attempts even before shellcode executes. Wrote a Splunk alert for it.',
//   },
//   {
//     title: 'Honeypot Deployment', status: 'COMPLETE',
//     what: 'Deployed T-Pot honeypot on a VPS. Logged real-world attack traffic — credential stuffing, Mirai variants, port scanners.',
//     learned: '94% of brute-force traffic hits port 22 within 3 minutes of a new IP going live. Default creds remain the #1 attack vector.',
//   },
//   {
//     title: 'Active Directory Lab', status: 'ACTIVE',
//     what: 'Built a 3-machine AD environment (DC + 2 workstations). Testing Kerberoasting, AS-REP roasting, and Pass-the-Hash.',
//     learned: 'Ongoing. Service accounts with SPNs and weak passwords are trivially crackable with Hashcat + rockyou.',
//   },
//   {
//     title: 'Traffic Analysis', status: 'ONGOING',
//     what: 'Daily practice with PCAP files from Malware Traffic Analysis. Identifying C2 beaconing, DNS tunneling, malware staging.',
//     learned: 'JA3/JA3S fingerprinting catches TLS-encrypted C2 even when domain names rotate. Suricata rules can match on it.',
//   },
// ];

// const statusClass = {
//   COMPLETE: 'text-cyber-green border-cyber-dim/30',
//   ACTIVE:   'text-yellow-400 border-yellow-500/30',
//   ONGOING:  'text-blue-400   border-blue-500/30',
// };

// export default function Labs() {
//   return (
//     <section id="labs" className="py-24 px-6 bg-cyber-green/[0.01]">
//       <div className="max-w-6xl mx-auto">
//         <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4">// 07. lab_environment</span>
//         <h2 className="font-display text-2xl text-cyber-green shadow-glow-sm mb-12">Home Lab</h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

//           {/* Specs */}
//           <div>
//             <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-5">// lab.config</span>
//             <div className="bg-cyber-card border border-cyber-border relative overflow-hidden">
//               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />
//               {labSetup.map((item, i) => (
//                 <div key={i}
//                   className={`flex items-center gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-cyber-green/[0.03]
//                     ${i < labSetup.length - 1 ? 'border-b border-cyber-border' : ''}`}>
//                   <span className="text-cyber-green min-w-[20px]">{item.icon}</span>
//                   <span className="font-mono text-xxs text-cyber-dim uppercase tracking-wider min-w-[80px]">{item.label}</span>
//                   <span className="font-mono text-xs text-cyber-text">{item.val}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Network diagram */}
//             <div className="mt-6">
//               <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-3">// network_topology</span>
//               <div className="bg-cyber-card border border-cyber-border relative p-5">
//                 <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />
//                 <pre className="font-mono text-xxs text-cyber-faint leading-relaxed whitespace-pre">{`[Host Machine]
//      │
//      ├── [NAT: 192.168.10.0/24]
//      │        ├── Kali Linux (10.10)  ← Attacker
//      │        └── Metasploitable (10.20)
//      │
//      └── [Host-Only: 192.168.20.0/24]
//               ├── DC-01      (20.10)
//               ├── WS-01      (20.11)
//               └── Splunk     (20.99)`}</pre>
//               </div>
//             </div>
//           </div>

//           {/* Experiments */}
//           <div>
//             <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-5">// experiments.log</span>
//             <div className="flex flex-col gap-4">
//               {experiments.map((e, i) => (
//                 <div key={i} className={`bg-cyber-card border border-cyber-border relative p-5 border-l-2 ${statusClass[e.status].split(' ')[0].replace('text-','border-')}`}>
//                   <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />

//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="font-display text-sm text-cyber-text">{e.title}</h4>
//                     <span className={`font-mono text-xxs border px-2 py-0.5 tracking-widest ${statusClass[e.status]}`}>{e.status}</span>
//                   </div>

//                   <p className="font-mono text-xs text-cyber-faint leading-relaxed mb-3">{e.what}</p>

//                   <div className="border-t border-cyber-border pt-3">
//                     <span className="font-mono text-xxs text-cyber-dim uppercase tracking-widest">KEY FINDING: </span>
//                     <span className="font-mono text-xs text-cyber-faint">{e.learned}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// not needed as of now