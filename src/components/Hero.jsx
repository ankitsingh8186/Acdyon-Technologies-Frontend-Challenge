import React from 'react';
import { ShieldCheck, Play, ArrowRight, Activity, Zap, Lock, Terminal } from 'lucide-react';

export default function Hero({ onTriggerEasterEgg }) {
  return (
    <section style={{ padding: '3.5rem 0 2.5rem', textAlign: 'center', position: 'relative' }}>
      <div className="container">
        {/* LIVE STATUS BADGE */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.75rem' }} className="badge badge-orange">
          <span className="pulse-dot"></span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>LIVE DEMO</span>
          <span style={{ opacity: 0.5 }}>|</span>
          <span>Acdyon Resilient Pipeline Engine v2.4</span>
        </div>

        {/* MAIN HEADLINE */}
        <h1 style={{ 
          fontSize: 'clamp(2.3rem, 5.5vw, 4.2rem)', 
          fontWeight: 800, 
          lineHeight: 1.12, 
          maxWidth: '1000px', 
          margin: '0 auto 1.5rem',
          letterSpacing: '-0.03em'
        }}>
          Ingest Web Data Out Of Platforms That <span className="gradient-text">Don't Want You To.</span>
        </h1>

        {/* SUBHEADLINE */}
        <p style={{ 
          fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
          color: 'var(--text-secondary)', 
          maxWidth: '820px', 
          margin: '0 auto 2.5rem',
          lineHeight: 1.6
        }}>
          Built for high-volume job board & listings ingestion. Bypass headless browser fingerprinting, auto-heal breaking DOM changes, and maintain zero account bans with intelligent request pacing.
        </p>

        {/* CTA BUTTONS */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '1rem', 
          flexWrap: 'wrap',
          marginBottom: '3.5rem'
        }}>
          <a href="#sandbox" className="btn btn-primary" style={{ padding: '0.9rem 1.8rem', fontSize: '1.05rem' }}>
            <Play size={18} fill="#ffffff" />
            Launch Interactive Sandbox
          </a>
          <a href="#architecture" className="btn btn-secondary" style={{ padding: '0.9rem 1.8rem', fontSize: '1.05rem' }}>
            View Architecture Specs
            <ArrowRight size={18} />
          </a>
        </div>

        {/* HONEST TELEMETRY COUNTERS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
          maxWidth: '1050px',
          margin: '0 auto'
        }}>
          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              padding: '0.75rem', 
              borderRadius: '12px', 
              background: 'rgba(16, 185, 129, 0.12)', 
              color: 'var(--accent-success)' 
            }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                0 Account Bans
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Zero credentials burned on low-risk feeds & APIs
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              padding: '0.75rem', 
              borderRadius: '12px', 
              background: 'rgba(249, 115, 22, 0.12)', 
              color: 'var(--accent-primary)' 
            }}>
              <Activity size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                142 ms P50
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Response latency with adaptive rate pacing
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '1.25rem', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              padding: '0.75rem', 
              borderRadius: '12px', 
              background: 'rgba(6, 182, 212, 0.12)', 
              color: 'var(--accent-secondary)' 
            }}>
              <Lock size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                4 Fingerprints
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Canvas, TLS, WebGL & HTTP/2 Header Spoofing
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
