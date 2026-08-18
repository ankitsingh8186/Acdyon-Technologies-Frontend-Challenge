import React, { useState } from 'react';
import { Sun, Moon, Terminal, Cpu, Menu, X, ShieldAlert } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onTriggerEasterEgg }) {
  const [clickCount, setClickCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      onTriggerEasterEgg();
      setClickCount(0);
    }
  };

  return (
    <nav className="glass-panel" style={{
      position: 'sticky',
      top: '1rem',
      zIndex: 100,
      margin: '1rem auto',
      maxWidth: '1280px',
      width: 'calc(100% - 2rem)',
      padding: '0.85rem 1.5rem',
      borderRadius: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* LOGO */}
        <div 
          onClick={handleLogoClick}
          title="Click 5 times for Developer Secret"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--accent-primary), #c2410c)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px var(--glow-orange)'
          }}>
            <Cpu size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
                ACDYON
              </span>
              <span className="badge badge-orange" style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem' }}>
                INGEST v2.4
              </span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1 }}>
              Resilient Extraction Engine
            </p>
          </div>
        </div>

        {/* DESKTOP LINKS */}
        <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <a href="#sandbox" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.92rem' }}>
            Live Sandbox
          </a>
          <a href="#architecture" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.92rem' }}>
            Architecture
          </a>
          <a href="#benchmarks" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.92rem' }}>
            Benchmarks & Ethics
          </a>
        </div>

        {/* CONTROLS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* THEME TOGGLE */}
          <button 
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '0.55rem',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {theme === 'dark' ? <Sun size={18} color="#f97316" /> : <Moon size={18} color="#475569" />}
          </button>

          {/* EASTER EGG QUICK BUTTON */}
          <button 
            onClick={onTriggerEasterEgg}
            title="Dev Console (Or press Konami Code)"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '10px',
              padding: '0.55rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Terminal size={18} />
          </button>

          {/* CTA */}
          <a href="#sandbox" className="btn btn-primary desktop-only" style={{ padding: '0.55rem 1.1rem', fontSize: '0.88rem' }}>
            Try Live Demo
          </a>

          {/* MOBILE TOGGLE */}
          <button 
            className="mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div style={{
          marginTop: '1rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <a 
            href="#sandbox" 
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600 }}
          >
            Live Sandbox
          </a>
          <a 
            href="#architecture" 
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600 }}
          >
            Architecture
          </a>
          <a 
            href="#benchmarks" 
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600 }}
          >
            Benchmarks & Ethics
          </a>
          <a 
            href="#sandbox" 
            className="btn btn-primary" 
            onClick={() => setMobileMenuOpen(false)}
            style={{ width: '100%' }}
          >
            Try Live Demo
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
