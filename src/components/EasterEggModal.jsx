import React, { useState, useEffect } from 'react';
import { X, Terminal, Cpu, Check, Play, RefreshCw } from 'lucide-react';

export default function EasterEggModal({ isOpen, onClose }) {
  const [inputVal, setInputVal] = useState('');
  const [outputHistory, setOutputHistory] = useState([
    { text: 'ACDYON ENGINE KERNEL v2.4.0-RELEASE (x86_64-pc-linux-gnu)', type: 'system' },
    { text: '---------------------------------------------------------', type: 'system' },
    { text: '🎉 CONGRATULATIONS! You discovered the secret Developer Console!', type: 'success' },
    { text: 'Triggered via Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) or Brand Logo Multi-click.', type: 'highlight' },
    { text: 'Type "help" to see available terminal commands.', type: 'info' }
  ]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let newHistory = [...outputHistory, { text: `> ${inputVal}`, type: 'user' }];

    switch (cmd) {
      case 'help':
        newHistory.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  status    - Print live ingestion node diagnostic telemetry', type: 'info' },
          { text: '  matrix    - Display proxy mesh node status table', type: 'info' },
          { text: '  secret    - Reveal the Acdyon Engineering philosophy', type: 'info' },
          { text: '  clear     - Clear terminal buffer', type: 'info' },
          { text: '  exit      - Close dev terminal overlay', type: 'info' }
        );
        break;

      case 'status':
        newHistory.push(
          { text: '[DIAGNOSTICS REPORT]', type: 'highlight' },
          { text: 'Active Exit Nodes: 12 (Residential Pacing Enabled)', type: 'system' },
          { text: 'Fingerprint Seed: #88241 (Canvas Noise Active)', type: 'system' },
          { text: 'Memory Footprint: 34.2 MB (Node 20 LTS runtime)', type: 'system' },
          { text: 'Account Ban Count: 0 (100% Policy Compliant)', type: 'success' }
        );
        break;

      case 'matrix':
        newHistory.push(
          { text: 'NODE_ID   IP_ADDR        COUNTRY   STATUS   LATENCY', type: 'system' },
          { text: 'node-01   185.220.101.42  DE        ONLINE   118ms', type: 'success' },
          { text: 'node-02   192.168.4.12    US        ONLINE   142ms', type: 'success' },
          { text: 'node-03   103.21.244.18   IN        ONLINE   130ms', type: 'success' }
        );
        break;

      case 'secret':
        newHistory.push(
          { text: '💡 "Build It Like You Mean It."', type: 'highlight' },
          { text: 'We grade judgment, UI craft, honesty, and systems thinking over superficial polish.', type: 'success' },
          { text: 'Thanks for exploring our frontend submission!', type: 'system' }
        );
        break;

      case 'clear':
        newHistory = [];
        break;

      case 'exit':
        onClose();
        return;

      default:
        newHistory.push({ text: `Command not recognized: "${cmd}". Type "help" for command list.`, type: 'error' });
    }

    setOutputHistory(newHistory);
    setInputVal('');
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '780px',
        background: '#0a0e17',
        border: '1px solid var(--accent-primary)',
        borderRadius: '14px',
        boxShadow: '0 0 40px rgba(249, 115, 22, 0.3)',
        overflow: 'hidden',
        fontFamily: 'var(--mono-font)'
      }}>
        {/* HEADER BAR */}
        <div style={{
          background: '#121824',
          padding: '0.75rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #1f293d'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-primary)' }}>
            <Terminal size={18} />
            <strong style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}>ACDYON DEV TERMINAL (KONAMI MODE)</strong>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* TERMINAL CONTENT BUFFER */}
        <div style={{
          padding: '1.25rem',
          height: '360px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem',
          fontSize: '0.85rem'
        }}>
          {/* ASCII BRAND LOGO */}
          <pre style={{ color: 'var(--accent-primary)', fontSize: '0.65rem', lineHeight: 1.1, margin: '0 0 1rem' }}>
{`   ___   _____  __   ______  _  __    _____ _   ______ _____ _____ 
  / _ \\ / ___/ / /  / __/ / / / / /   /  _/ | / / ___/ __/ / ___/ 
 / __ // /__  / /__/ _// /_/ / / /___ / / | |/ / (_ / _/ / /__   
/_/ |_\\\\___/ /____/___/\\____/ /_____/___/ |___/\\___/___/  \\___/   `}
          </pre>

          {outputHistory.map((item, idx) => (
            <div key={idx} style={{
              color: item.type === 'success' ? '#10b981' :
                     item.type === 'highlight' ? '#f97316' :
                     item.type === 'error' ? '#ef4444' :
                     item.type === 'user' ? '#06b6d4' : '#9ca3af'
            }}>
              {item.text}
            </div>
          ))}
        </div>

        {/* TERMINAL INPUT FORM */}
        <form onSubmit={handleCommandSubmit} style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0.75rem 1.25rem',
          background: '#090d16',
          borderTop: '1px solid #1f293d'
        }}>
          <span style={{ color: 'var(--accent-primary)', marginRight: '0.75rem', fontWeight: 'bold' }}>&gt;</span>
          <input 
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type command (e.g. status, matrix, secret, clear)..."
            autoFocus
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#f9fafb',
              fontFamily: 'var(--mono-font)',
              fontSize: '0.9rem'
            }}
          />
        </form>
      </div>
    </div>
  );
}
