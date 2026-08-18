import React from 'react';
import { Cpu, Heart, Code2 } from 'lucide-react';

export default function Footer({ onTriggerEasterEgg }) {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '3rem 0 2rem',
      marginTop: '4rem'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {/* BRAND */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'var(--accent-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff'
            }}>
              <Cpu size={18} />
            </div>
            <div>
              <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>ACDYON INGEST STUDIO</strong>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Resilient Data Extraction Architecture</div>
            </div>
          </div>

          {/* FOOTER LINKS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', fontSize: '0.9rem' }}>
            <a href="#sandbox" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Live Sandbox</a>
            <a href="#architecture" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Architecture</a>
            <a href="#benchmarks" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Benchmarks</a>
            <button 
              onClick={onTriggerEasterEgg}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent-primary)',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 600
              }}
            >
              Secret Terminal ⌘
            </button>
          </div>
        </div>

        {/* COPYRIGHT & ATTRIBUTION */}
        <div style={{
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.82rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} Acdyon Technologies Engineering Challenge. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Code2 size={16} color="var(--accent-primary)" />
            <span>Crafted for Acdyon Technologies Engineering Track</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
