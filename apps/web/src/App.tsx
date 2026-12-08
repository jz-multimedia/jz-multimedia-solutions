import { useEffect, useState } from "react";

type ApiStatus = "checking" | "online" | "offline";

const workspaces = [
  {
    number: "01",
    title: "Photo Studio",
    description: "Retouch images, build compositions, and work with layers.",
    status: "Existing editor",
    symbol: "◫"
  },
  {
    number: "02",
    title: "Video Studio",
    description: "Shape footage on a timeline with effects and transitions.",
    status: "In development",
    symbol: "▶"
  },
  {
    number: "03",
    title: "Design Studio",
    description: "Create layouts, graphics, and reusable design projects.",
    status: "Planned",
    symbol: "✳"
  },
  {
    number: "04",
    title: "Motion Studio",
    description: "Animate titles, shapes, and visual elements.",
    status: "Planned",
    symbol: "⌁"
  }
];

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/health", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API health check failed");
        return response.json();
      })
      .then(() => setApiStatus("online"))
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setApiStatus("offline");
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="JZ Studio Pro home">
          <span className="brand-mark">JZ</span>
          <span className="brand-name">JZ Studio <b>Pro</b></span>
        </a>

        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#overview"><span>⌂</span> Overview</a>
          <a className="nav-link" href="#studios"><span>▦</span> Creative studios</a>
          <a className="nav-link" href="#projects"><span>▤</span> My projects</a>
          <a className="nav-link" href="#assets"><span>◇</span> Asset library</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="api-indicator">
            <span className={`status-dot ${apiStatus}`} />
            <span>
              <strong>API {apiStatus === "checking" ? "checking" : apiStatus}</strong>
              <small>{apiStatus === "online" ? "Development server connected" : apiStatus === "offline" ? "Start the API workspace" : "Connecting to local server"}</small>
            </span>
          </div>
          <div className="profile-placeholder">
            <span className="avatar">JZ</span>
            <span><strong>Guest workspace</strong><small>Account system not connected</small></span>
          </div>
        </div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-note"><span className="secure-icon">✧</span> Your creative space</div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <div className="eyebrow">THE CREATIVE WORKSPACE</div>
              <h1>Make something <em>remarkable.</em></h1>
              <p>One calm, connected place for your creative work. Pick a studio and bring your next idea to life.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-core">JZ<span>✦</span></div>
            </div>
          </section>

          <section className="section-heading" id="studios">
            <div><div className="eyebrow">YOUR TOOLKIT</div><h2>Creative studios</h2></div>
            <span className="section-count">04 WORKSPACES</span>
          </section>

          <div className="studio-grid">
            {workspaces.map((workspace) => (
              <article className="studio-card" key={workspace.number}>
                <div className="card-top">
                  <span className="studio-symbol">{workspace.symbol}</span>
                  <span className="studio-number">{workspace.number}</span>
                </div>
                <div className="card-copy">
                  <h3>{workspace.title}</h3>
                  <p>{workspace.description}</p>
                </div>
                <div className="card-bottom">
                  <span className={workspace.status === "Existing editor" ? "status-label available" : "status-label"}>{workspace.status}</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>

          <section className="lower-grid">
            <article className="welcome-card" id="projects">
              <div className="eyebrow">YOUR CREATIVE JOURNEY</div>
              <h2>Your projects will live here.</h2>
              <p>Project accounts and secure cloud saving are part of the next foundation milestone. For now, this is the new workspace shell.</p>
              <span className="coming-label">PROJECT LIBRARY — NEXT STAGE</span>
            </article>
            <article className="note-card" id="assets">
              <span className="note-icon">✳</span>
              <h3>Designed to feel simple.</h3>
              <p>Powerful creative tools should feel welcoming, not overwhelming. We'll build the controls in clear, focused steps.</p>
            </article>
          </section>

          <footer className="footer">
            <span>JZ STUDIO PRO <span className="footer-dot">•</span> FOUNDATION 0.1</span>
            <span>Built for ideas in motion.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

export default App;
