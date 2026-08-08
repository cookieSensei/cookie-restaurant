export default function Home() {
  return (
    <main className="cookie-page">
      <nav className="navbar">
        <div className="logo">
          cookie<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#reserve" className="nav-button">
          Reserve a Table
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">GOOD FOOD. GOOD MOOD.</p>

          <h1>
            Eat happy.
            <br />
            <span>Stay hungry.</span>
          </h1>

          <p className="hero-description">
            A neighborhood restaurant serving bold flavors, warm plates,
            creative drinks, and a little bit of magic.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-button">
              Explore Menu
            </a>

            <a href="#reserve" className="secondary-button">
              Book a Table →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}