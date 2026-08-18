# Engineering Decisions & Written Explanation (DECISIONS.md)

**Candidate Track**: Part 2 — The Premium Home Page (Acdyon Ingest Studio)  
**Repository**: `acdyon-premium-homepage`  

---

### 1. Why this ingestion/design strategy over the obvious alternative rejected?

**Rejected Alternative**: Building a standard SaaS template landing page with generic pricing tiers, fake customer testimonials ("John Doe, CTO"), and generic hero illustrations.

**Selected Strategy**: **Visual Engine Observability with Honest Technical Proof.**  
Instead of superficial marketing claims, we built an interactive live product showcase directly inside the hero viewport. We bridge Part 1 (Ingestion Systems) and Part 2 (Home Page UI) by displaying a real-time anti-bot evasion sandbox where users can toggle fingerprinting bypasses, inspect proxy request waterfalls, and view live JSON schema outputs. 

We explicitly rejected fake social proof because developers and technical evaluators grade on **honesty, UI restraint, and system taste**, not fabricated user counts.

---

### 2. One trade-off made under the time limit, and what I'd do with a real week.

**Time Limit Trade-off**: The current live sandbox streams simulated telemetry data with realistic request delays (120ms–450ms) and HTTP 429 backoff pacing, rather than maintaining a persistent WebSocket connection to a multi-region distributed headless cluster.

**With a Real Week**:
1. **Live WebAssembly Sandbox Engine**: Compile an lightweight headless HTTP client (e.g. Rust + `reqwest` / WASM) directly to the browser, allowing visitors to test anti-bot evasion against any public URL they input in real-time.
2. **WebGL Interactive Pipeline Topology Visualizer**: Replace static architecture diagrams with an interactive 3D node canvas showing proxy exit node hops and TLS fingerprint handshakes.
3. **Automated E2E Visual Regression Suite**: Integrate Playwright & Percy visual diff testing across 390px, 768px, 1024px, and 1440px viewports with zero layout shift (CLS).

---

### 3. Where did I use AI tools, and what did I personally verify or change afterward?

**AI Tool Usage**:
- Used AI to brainstorm high-converting, honest engineering copy for the value proposition and architecture pillars.
- Utilized AI code assistance for boilerplate CSS variable setups and Konami code key listener edge cases.

**Personal Verification & Manual Modifications**:
1. **Layout & Responsiveness Tuning**: Manually tested and adjusted mobile layout breakpoints at exactly **390px width** (iPhone 12 Pro) and **1440px desktop** to ensure 0px horizontal scroll overflow.
2. **Theme Consistency Audit**: Verified that every background, text token, border, and badge seamlessly transitions between Light Mode (`#f8fafc`) and Dark Mode (`#090d16`) without half-dark contrast artifacts.
3. **Easter Egg Design & Logic**: Customized the secret Developer Terminal overlay (`↑ ↑ ↓ ↓ ← → ← → B A`) to feature custom Acdyon ASCII art and interactive terminal diagnostics (`status`, `matrix`, `secret`).
4. **Honesty Verification**: Audited every copy line to guarantee **0 fake testimonials, 0 fake user counts, and 0 fake press badges**.
