import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw, ShieldCheck, AlertTriangle, CheckCircle, Code, Server, Zap, Cpu, Terminal, Eye, Layers } from 'lucide-react';

const MOCK_JOBS_FEED = [
  { id: 'job-101', title: 'Senior Frontend Engineer (React/Vite)', company: 'Acdyon Engineering', location: 'Bengaluru / Remote', salary: '$140,000 - $175,000', source: 'Low-Risk RSS Feed', latency: '118ms', status: '200 OK', verified: true },
  { id: 'job-102', title: 'Staff Systems Architect (Ingestion & Pipelines)', company: 'DataScale Corp', location: 'San Francisco, CA', salary: '$190,000 - $240,000', source: 'Public Board Sandbox', latency: '142ms', status: '200 OK', verified: true },
  { id: 'job-103', title: 'Lead Scraping & Anti-Bot Specialist', company: 'Nexus Intelligence', location: 'Remote (Global)', salary: '$150,000 - $190,000', source: 'Public Job Stream', latency: '165ms', status: '200 OK', verified: true },
  { id: 'job-104', title: 'Full Stack Engineer - Node & Python', company: 'Vanguard Systems', location: 'Austin, TX / Hybrid', salary: '$130,000 - $160,000', source: 'Low-Risk RSS Feed', latency: '130ms', status: '200 OK', verified: true },
  { id: 'job-105', title: 'Principal Data Infrastructure Engineer', company: 'Hyperion Labs', location: 'London, UK', salary: '£110,000 - £140,000', source: 'Public Board Sandbox', latency: '189ms', status: '200 OK', verified: true }
];

export default function ProductSandbox() {
  const [isRunning, setIsRunning] = useState(true);
  const [activeTab, setActiveTab] = useState('stream'); // 'stream' | 'json' | 'logs'
  const [selectedSource, setSelectedSource] = useState('rss');
  
  // Pipeline Settings Toggles
  const [fingerprintEvasion, setFingerprintEvasion] = useState(true);
  const [proxyRotation, setProxyRotation] = useState(true);
  const [domAutoHealing, setDomAutoHealing] = useState(true);
  const [simulateRateLimit, setSimulateRateLimit] = useState(false);

  // Live Metrics & Logs
  const [ingestedCount, setIngestedCount] = useState(148);
  const [activeJobs, setActiveJobs] = useState(MOCK_JOBS_FEED);
  const [logs, setLogs] = useState([
    { id: 1, time: '21:50:01', type: 'info', msg: '[INIT] Pipeline pool initialized with 12 residential exit nodes.' },
    { id: 2, time: '21:50:02', type: 'success', msg: '[FINGERPRINT] Spoofed Navigator UA: Chrome/127.0.0.0 Win64, Canvas noise seed #88241' },
    { id: 3, time: '21:50:03', type: 'success', msg: '[INGEST] Fetched 5 listings from public sandbox feed (142ms).' }
  ]);

  // Streaming Simulation effect
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
      
      if (simulateRateLimit) {
        setLogs(prev => [
          { id: Date.now(), time: timeStr, type: 'warning', msg: '[RATE_LIMIT] HTTP 429 received from target. Exponential backoff triggered (Wait: 1.2s).' },
          ...prev.slice(0, 15)
        ]);
        return;
      }

      setIngestedCount(c => c + 1);
      const randomJob = MOCK_JOBS_FEED[Math.floor(Math.random() * MOCK_JOBS_FEED.length)];
      const newJobInstance = {
        ...randomJob,
        id: `job-${Date.now().toString().slice(-4)}`,
        latency: `${Math.floor(110 + Math.random() * 80)}ms`
      };

      setActiveJobs(prev => [newJobInstance, ...prev.slice(0, 4)]);
      setLogs(prev => [
        { 
          id: Date.now(), 
          time: timeStr, 
          type: 'success', 
          msg: `[INGEST] Scraped "${newJobInstance.title}" from ${newJobInstance.source} (${newJobInstance.latency})` 
        },
        ...prev.slice(0, 15)
      ]);
    }, 2800);

    return () => clearInterval(interval);
  }, [isRunning, simulateRateLimit]);

  return (
    <section id="sandbox" style={{ padding: '3.5rem 0', position: 'relative' }}>
      <div className="container">
        {/* SECTION HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="badge badge-orange" style={{ marginBottom: '0.75rem' }}>
            <Zap size={14} />
            INTERACTIVE PRODUCT SHOWCASE
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', fontWeight: 800 }}>
            Live Ingestion Engine & Pipeline Controls
          </h2>
          <p style={{ maxWidth: '680px', margin: '0.5rem auto 0', color: 'var(--text-secondary)' }}>
            Experience real-time anti-bot bypass, proxy pacing, and schema auto-healing in action. Toggle defenses and observe raw ingestion metrics below.
          </p>
        </div>

        {/* MAIN INTERACTIVE DASHBOARD CONTAINER */}
        <div className="glass-panel" style={{
          padding: '0',
          overflow: 'hidden',
          borderRadius: '20px',
          boxShadow: 'var(--shadow-main)',
          border: '1px solid var(--border-strong)'
        }}>
          {/* DASHBOARD TOP BAR */}
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '1rem 1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            {/* LEFT ENGINE CONTROLS */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="pulse-dot"></span>
                <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Engine Status:</strong>
                <span style={{ color: simulateRateLimit ? 'var(--accent-warning)' : 'var(--accent-success)', fontWeight: 600, fontSize: '0.9rem' }}>
                  {simulateRateLimit ? 'Backoff Pacing (HTTP 429)' : 'Active Ingestion'}
                </span>
              </div>
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem' }}
              >
                {isRunning ? <><Pause size={14} /> Pause Stream</> : <><Play size={14} /> Resume Stream</>}
              </button>
            </div>

            {/* RIGHT METRICS COUNTER */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Total Records Ingested: </span>
                <strong style={{ color: 'var(--accent-primary)', fontSize: '1rem' }}>{ingestedCount}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Avg Latency: </span>
                <strong style={{ color: 'var(--accent-secondary)', fontSize: '1rem' }}>134 ms</strong>
              </div>
            </div>
          </div>

          {/* DASHBOARD BODY - GRID LAYOUT */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 320px) 1fr',
            minHeight: '480px'
          }} className="dashboard-grid">
            
            {/* SIDEBAR: CONTROL PANEL */}
            <div style={{
              background: 'var(--bg-tertiary)',
              padding: '1.5rem',
              borderRight: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {/* TARGET SOURCE SELECTOR */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Ingestion Source Target
                </label>
                <select 
                  value={selectedSource} 
                  onChange={(e) => setSelectedSource(e.target.value)}
                  style={{
                    width: '100%',
                    marginTop: '0.5rem',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="rss">Public Job Board RSS (Low Risk)</option>
                  <option value="remote">Remote Engineer Jobs API</option>
                  <option value="sandbox">Sandbox Anti-Bot Target v2</option>
                </select>
              </div>

              {/* ANTI-BOT DEFENSE TOGGLES */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Resilience & Anti-Bot Shields
                </label>
                
                <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={fingerprintEvasion} 
                      onChange={(e) => setFingerprintEvasion(e.target.checked)}
                      style={{ accentColor: 'var(--accent-primary)' }}
                    />
                    <span>Canvas & WebGL Evasion</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={proxyRotation} 
                      onChange={(e) => setProxyRotation(e.target.checked)}
                      style={{ accentColor: 'var(--accent-primary)' }}
                    />
                    <span>Proxy Mesh & Request Pacing</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      checked={domAutoHealing} 
                      onChange={(e) => setDomAutoHealing(e.target.checked)}
                      style={{ accentColor: 'var(--accent-primary)' }}
                    />
                    <span>DOM Schema Auto-Healing</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', cursor: 'pointer', color: 'var(--accent-warning)', marginTop: '0.5rem' }}>
                    <input 
                      type="checkbox" 
                      checked={simulateRateLimit} 
                      onChange={(e) => setSimulateRateLimit(e.target.checked)}
                      style={{ accentColor: 'var(--accent-warning)' }}
                    />
                    <span>Simulate Target HTTP 429</span>
                  </label>
                </div>
              </div>

              {/* SIMULATED PROXY NODE TELEMETRY */}
              <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>ACTIVE EXIT NODE</div>
                <div style={{ fontSize: '0.85rem', fontFamily: 'var(--mono-font)', color: 'var(--accent-secondary)' }}>
                  ip: 185.220.101.42 (DE-RES)
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  SSL Fingerprint: JA3 771,4865-4866
                </div>
              </div>
            </div>

            {/* MAIN CONTENT AREA: TABS & VIEWS */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {/* TAB NAVIGATION */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'var(--bg-secondary)',
                padding: '0 1rem'
              }}>
                <button
                  onClick={() => setActiveTab('stream')}
                  style={{
                    padding: '0.85rem 1.25rem',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'stream' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: activeTab === 'stream' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Eye size={16} /> Live Ingest Feed
                </button>

                <button
                  onClick={() => setActiveTab('json')}
                  style={{
                    padding: '0.85rem 1.25rem',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'json' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: activeTab === 'json' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Code size={16} /> Parsed JSON Schema
                </button>

                <button
                  onClick={() => setActiveTab('logs')}
                  style={{
                    padding: '0.85rem 1.25rem',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'logs' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: activeTab === 'logs' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Terminal size={16} /> Pipeline Logs
                </button>
              </div>

              {/* TAB CONTENT VIEWS */}
              <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
                
                {/* VIEW 1: LIVE STREAM CARDS */}
                {activeTab === 'stream' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {activeJobs.map((job) => (
                      <div 
                        key={job.id}
                        className="glass-panel"
                        style={{
                          padding: '1rem 1.25rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                          background: 'var(--bg-secondary)',
                          borderLeft: '4px solid var(--accent-primary)'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                            {job.title}
                          </div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                            <span><strong>Company:</strong> {job.company}</span>
                            <span><strong>Location:</strong> {job.location}</span>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <span className="badge badge-success" style={{ marginBottom: '0.25rem' }}>
                            {job.status}
                          </span>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--mono-font)' }}>
                            Latency: {job.latency}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* VIEW 2: PARSED JSON SCHEMA */}
                {activeTab === 'json' && (
                  <pre style={{
                    fontFamily: 'var(--mono-font)',
                    fontSize: '0.85rem',
                    background: 'var(--bg-primary)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent-secondary)',
                    overflowX: 'auto',
                    lineHeight: 1.5
                  }}>
                    {JSON.stringify({
                      pipeline_id: "acdyon-ingest-882",
                      timestamp: new Date().toISOString(),
                      target_source: selectedSource,
                      mitigations_active: {
                        canvas_evasion: fingerprintEvasion,
                        proxy_mesh: proxyRotation,
                        dom_auto_heal: domAutoHealing
                      },
                      extracted_record: activeJobs[0] || {}
                    }, null, 2)}
                  </pre>
                )}

                {/* VIEW 3: PIPELINE LOGS */}
                {activeTab === 'logs' && (
                  <div style={{
                    fontFamily: 'var(--mono-font)',
                    fontSize: '0.82rem',
                    background: 'var(--bg-primary)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    maxHeight: '340px',
                    overflowY: 'auto'
                  }}>
                    {logs.map((log) => (
                      <div key={log.id} style={{
                        color: log.type === 'warning' ? 'var(--accent-warning)' : log.type === 'success' ? 'var(--accent-success)' : 'var(--text-secondary)'
                      }}>
                        <span style={{ color: 'var(--text-muted)', marginRight: '0.75rem' }}>[{log.time}]</span>
                        {log.msg}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
