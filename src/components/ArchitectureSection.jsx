import React from 'react';
import { EyeOff, RefreshCw, Cpu, ShieldAlert, GitMerge, FileText, CheckCircle2, Lock } from 'lucide-react';

export default function ArchitectureSection() {
  const pillars = [
    {
      icon: <EyeOff size={24} color="var(--accent-primary)" />,
      title: "1. Detection Surface Evasion",
      desc: "Automated clients reveal themselves through predictable browser fingerprints (navigator.webdriver, headless Canvas noise, uniform HTTP/2 headers, zero mouse jitter).",
      details: [
        "Headless Canvas & WebGL noise injection to break fingerprint hashing",
        "TLS Client Hello JA3 fingerprint randomization per request",
        "Natural mouse curve & request interval jitter (120ms - 450ms gaussian distribution)",
        "Automated HTTP header ordering matching actual Chrome/Firefox builds"
      ]
    },
    {
      icon: <RefreshCw size={24} color="var(--accent-secondary)" />,
      title: "2. Ingestion & Pacing Strategy",
      desc: "Avoiding IP burn requires intelligent request pacing, session rotation, and instant fallbacks when a target source starts throttling.",
      details: [
        "Residential & Mobile IP pool mesh with automatic node rotation",
        "Identity & Cookie isolation per target domain runner",
        "Adaptive rate-limiting with exponential backoff on HTTP 429 / CAPTCHA triggers",
        "Fallback pipeline: RSS/API primary → Headless DOM parse secondary"
      ]
    },
    {
      icon: <GitMerge size={24} color="var(--accent-success)" />,
      title: "3. Pipeline Resilience & Auto-Healing",
      desc: "Platforms change HTML markup overnight. Our pipeline uses resilient fuzzy schema mapping to prevent silent pipeline breaks.",
      details: [
        "CSS selector fallback chains (Primary → Microdata → Semantic XPath)",
        "Empty payload validation: Fails fast rather than saving corrupted null rows",
        "Automated anomaly alerts when target DOM drift exceeds 15% threshold",
        "Idempotent database upserts using job payload hashing (SHA-256)"
      ]
    },
    {
      icon: <ShieldAlert size={24} color="var(--accent-warning)" />,
      title: "4. Ethical & Technical Boundaries",
      desc: "Every platform has terms of service. We maintain a firm technical and legal boundary to protect compliance and platform integrity.",
      details: [
        "Public Data Only: Zero ingestion behind user login credentials or paywalls",
        "Respect Robots.txt crawl-delay & rate boundaries where declared",
        "No PII Harvesting: Strictly public business listings & publicly posted job data",
        "Immediate throttle down when target site indicates server load overload"
      ]
    }
  ];

  return (
    <section id="architecture" style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="badge badge-orange" style={{ marginBottom: '0.75rem' }}>
            <Cpu size={14} />
            SYSTEMS THINKING & ARCHITECTURE
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontWeight: 800 }}>
            How The Ingestion Engine Survives Anti-Bot Defenses
          </h2>
          <p style={{ maxWidth: '720px', margin: '0.5rem auto 0', color: 'var(--text-secondary)' }}>
            A deep-dive technical breakdown of fingerprint neutralization, adaptive pacing, schema auto-healing, and strict ethical boundaries.
          </p>
        </div>

        {/* PILLARS GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.75rem'
        }}>
          {pillars.map((item, idx) => (
            <div key={idx} className="card-premium" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <div style={{
                  padding: '0.65rem',
                  borderRadius: '12px',
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{item.title}</h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                {item.desc}
              </p>

              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {item.details.map((detail, dIdx) => (
                  <div key={dIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={15} color="var(--accent-success)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
