import React from 'react';
import { useState } from 'react';

const projects = [
  {
    id: '001', title: 'secure network configuration (cisco packet tracer)', category: 'blue team', severity: 'CRITICAL',
    problem: 'Flat networks expose every device to every other device — a single compromised host can reach the entire infrastructure. The goal was to design and implement VLAN segmentation to isolate traffic, reduce the attack surface, and enforce inter-department security boundaries..',
    tools: ['Nmap','Nessus','Wireshark','Metasploit'],
    steps: ['Passive recon: OSINT + DNS enumeration','Active scan: nmap -sV -sC -O on /24 subnet','Vulnerability correlation with CVE database','Exploitation of MS17-010 on patching test VM','Report with CVSS scoring'],
    result: '14 vulnerabilities found (3 Critical, 6 High). MS17-010 led to full domain compromise in lab. Delivered remediation roadmap.',
  },
  {
    id: '002', title: 'Web App Penetration Test', category: 'Red Team', severity: 'HIGH',
    problem: 'DVWA used as a proxy for a real-world web assessment scenario covering OWASP Top 10.',
    tools: ['Burp Suite','SQLmap','Nikto','OWASP ZAP'],
    steps: ['Spider & crawl target, map attack surface','Manual SQL injection via Burp Intercept','Blind SQLi extraction using SQLmap --dbs','Stored XSS payload delivery','IDOR & broken auth testing'],
    result: 'Confirmed SQL injection, Stored XSS, IDOR, and Session Fixation. Full writeup with PoC payloads.',
  },
  {
    id: '003', title: 'Phishing Detection Script', category: 'Blue Team', severity: 'TOOL',
    problem: 'Build a Python tool to analyze email headers and URLs for phishing indicators — automated triage for SOC analysts.',
    tools: ['Python','Requests','VirusTotal API','Whois'],
    steps: ['Parse raw email headers (SPF/DKIM/DMARC)','Extract and defang URLs from body','Query VirusTotal API for URL reputation','Whois lookup on sender domain age','Generate risk score 0–100'],
    result: 'Correctly flagged 94% of phishing emails in test dataset. Reduced analyst triage time from ~8min to ~45sec.',
  },
  {
    id: '004', title: 'SIEM Alert Engineering', category: 'Blue Team', severity: 'MEDIUM',
    problem: 'Configure Splunk to detect brute-force attacks, failed logins, and lateral movement on a simulated network.',
    tools: ['Splunk','Windows Event Logs','Sysmon','MITRE ATT&CK'],
    steps: ['Ingest Windows security events into Splunk','Write SPL for EventID 4625 (failed logon)','Correlation rule: >5 failures in 60s = alert','Map detections to MITRE ATT&CK T1110','Build SOC dashboard'],
    result: 'Detected 100% of simulated brute-force attacks. Mean-time-to-detect reduced from 12min to 90sec.',
  },
  {
    id: '005', title: 'Malware Behavior Analysis', category: 'Malware', severity: 'CRITICAL',
    problem: 'Analyze a suspicious PE binary in an isolated sandbox without detonating on live infrastructure.',
    tools: ['Cuckoo Sandbox','Ghidra','Process Monitor','Wireshark'],
    steps: ['Static analysis: strings, imports, entropy','Submit to Cuckoo for dynamic execution','Monitor syscalls, registry writes, network callbacks','Ghidra decompilation of suspicious functions','Document IOCs (hashes, C2 IPs, mutex names)'],
    result: 'Identified as AgentTesla variant. Extracted 3 C2 domains, 2 persistence mechanisms, keylogger module.',
  },
  {
    id: '006', title: 'Password Auditing Lab', category: 'Red Team', severity: 'HIGH',
    problem: 'Assess strength of an Active Directory password policy using offline hash cracking techniques.',
    tools: ['Hashcat','John the Ripper','Impacket','RockYou'],
    steps: ['Extract NTLM hashes from SAM/NTDS.dit (lab DC)','Dictionary attack with RockYou wordlist','Rule-based mutations (leetspeak, date appends)','Mask attack for patterns (Company+Year+!)','Report: cracked % + avg crack time'],
    result: '73% of hashes cracked within 4 hours. Top pattern: CompanyName+Year. Recommended passphrase policy + MFA.',
  },
];

const severityClass = {
  CRITICAL: { bg: 'bg-red-500/10',    border: 'border-red-500/30',    text: 'text-red-400'        },
  HIGH:     { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400'      },
  MEDIUM:   { bg: 'bg-blue-500/10',   border: 'border-blue-500/30',   text: 'text-blue-400'        },
  TOOL:     { bg: 'bg-cyber-green/10',border: 'border-cyber-dim/30',  text: 'text-cyber-green'     },
};

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <span className="font-mono text-tiny text-cyber-dim uppercase tracking-widest block mb-4">  projects</span>
     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map(p => {
          const sv = severityClass[p.severity];
          return (
            <div key={p.id}
              onClick={() => setSelected(p)}
              className="bg-cyber-card border border-cyber-border relative cursor-pointer p-6
                transition-all duration-200 hover:border-cyber-dim hover:-translate-y-0.5 group rounded-md">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-dim to-transparent" />

              <div className="flex justify-between items-start mb-4">
                <span className="font-display text-xxs text-cyber-muted">[{p.id}]</span>
                <div className="flex flex-col items-end gap-1.5">
                  <span className={`font-mono text-xxs px-2 py-0.5 border ${sv.bg} ${sv.border} ${sv.text} tracking-wider`}>{p.severity}</span>
                  <span className="font-mono text-xxs px-2 py-0.5 border border-cyber-border text-cyber-dim tracking-wider">{p.category}</span>
                </div>
              </div>

              <h3 className="font-display text-sm text-cyber-text mb-3 leading-snug group-hover:text-cyber-green transition-colors duration-200">{p.title}</h3>
              <p className="font-mono text-xs text-cyber-faint leading-relaxed mb-4">{p.problem}</p>

              <div className="flex flex-wrap gap-1">
                {p.tools.map(t => (
                  <span key={t} className="font-mono text-xxs px-2 py-0.5 border border-cyber-border text-cyber-dim uppercase tracking-wider">{t}</span>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-cyber-border flex justify-between items-center">
                <a href="https://www.linkedin.com/in/sunday-ogunlade-6828743b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios" className="font-mono text-xxs text-cyber-dim">View report →</a>
                <span className="w-1 h-1 rounded-full bg-cyber-green" />
              </div>
            </div>
          );
        })}
      </div>

      {/* {selected && (
        <div onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
          <div onClick={e => e.stopPropagation()}
            className="bg-cyber-card border border-cyber-dim/40 relative max-w-2xl w-full max-h-[85vh] overflow-y-auto p-9">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-green to-transparent" />

            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="font-display text-xxs text-cyber-muted block mb-2">CASE [{selected.id}] — {selected.category}</span>
                <h3 className="font-display text-xl text-cyber-green">{selected.title}</h3>
              </div>
              <button onClick={() => setSelected(null)}
                className="bg-transparent border border-cyber-border text-cyber-dim cursor-pointer w-8 h-8 flex items-center justify-center font-mono text-lg hover:border-cyber-dim hover:text-cyber-green transition-colors duration-200">
                ×
              </button>
            </div>

            {[{ label: 'PROBLEM', content: selected.problem }, { label: 'TOOLS', content: selected.tools.join(' · ') }, { label: 'RESULT', content: selected.result }].map(s => (
              <div key={s.label} className="mb-5">
                <span className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-2">{s.label}</span>
                <p className="font-mono text-sm text-cyber-text leading-relaxed">{s.content}</p>
              </div>
            ))}

            <div>
              <span className="font-mono text-xxs text-cyber-dim uppercase tracking-widest block mb-3">PROCESS</span>
              <div className="flex flex-col gap-2">
                {selected.steps.map((s, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="font-display text-cyber-green text-xs min-w-[24px]">{String(i + 1).padStart(2, '0')}.</span>
                    <span className="font-mono text-xs text-cyber-faint leading-relaxed">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )} */}
    </section>
  );
}
