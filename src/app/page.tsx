export default function Home() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="https://socia.ink" aria-label="Socia home">
          <span className="brand-mark" aria-hidden="true">
            s
          </span>
          <span>socia.ink</span>
        </a>
        <span className="status-pill">
          <span className="status-dot" />
          Now live
        </span>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <span>New</span>
          <p>The creator era starts here</p>
        </div>

        <h1>
          Your ideas deserve
          <br />
          <span>a place to grow.</span>
        </h1>

        <p className="hero-copy">
          Socia is now live. A fresh home for creators to share their world,
          connect with people, and turn passion into momentum.
        </p>

        <a
          className="cta"
          href="https://socia.ink/dashboard"
          aria-label="Open your Socia dashboard"
        >
          <span>Open your dashboard</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>

        <div className="launch-note">
          <span className="note-line" />
          <p>
            <strong>Our new product is now launched at socia.ink.</strong>
            <span>Start creating today.</span>
          </p>
        </div>
      </section>

      <div className="decorative-card card-left" aria-hidden="true">
        <span className="mini-avatar">S</span>
        <span className="mini-line line-one" />
        <span className="mini-line line-two" />
      </div>
      <div className="decorative-card card-right" aria-hidden="true">
        <span className="spark">✦</span>
        <span className="mini-line line-three" />
        <span className="mini-line line-four" />
      </div>

      <footer>
        <p>Made for creators, everywhere.</p>
        <span>© 2026 Socia</span>
      </footer>
    </main>
  );
}
