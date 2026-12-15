export default function Home() {
  return (
    <main className="landing">
      <div className="topline" aria-label="Kyoto Student Hub">
        <span className="mark" aria-hidden="true">K</span>
        <span>KYOTO STUDENT HUB</span>
      </div>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
        <h1 id="hero-title">Kyoto<br className="mobile-break" /> Student Hub<span className="period">.</span></h1>
        <p className="subtitle">京都留学，从这里开始。</p>
        <div className="hero-rule" />
        <p className="description">为每一段京都留学旅程，准备好可靠的第一步。</p>
      </section>

      <footer className="footer">
        <span>STUDY · LIVE · GROW</span>
        <span>KYOTO, JAPAN <span className="footer-dot">●</span></span>
      </footer>
      <div className="sun" aria-hidden="true" />
    </main>
  );
}
