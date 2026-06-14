import './Hero.css';

const PARTICLE_COUNT = 10;

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      {/* ── Background layers ── */}
      <div className="hero-grid-overlay" />

      {/* Floating particles */}
      <div className="hero-particles">
        {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
          <span className="hero-particle" key={i} />
        ))}
      </div>

      {/* Hero background image (right half) */}
      <div className="hero-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
          alt="Library bookshelf"
          loading="eager"
        />
      </div>

      {/* ── Main content grid ── */}
      <div className="hero-content-wrapper">
        {/* Left column */}
        <div className="hero-content">
          {/* Tag badge */}
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            AI Powered Education Ecosystem
          </div>

          {/* Heading */}
          <h1 className="hero-heading">
            The Future Of
            <br />
            <span className="highlight">Education</span>
            <br />
            Starts Here.
          </h1>

          {/* Description */}
          <p className="hero-description">
            EduNexon is a modern all-in-one platform for schools, colleges,
            universities and coaching institutes — combining LMS, ERP, CRM, SIS,
            AI&nbsp;automation, communication and analytics into one seamless
            ecosystem.
          </p>

          {/* CTA buttons */}
          <div className="hero-cta">
            <button className="btn-primary" type="button">
              Book Free Demo
              <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <button className="btn-ghost" type="button">
              Explore Platform
            </button>
          </div>
        </div>

        {/* Right column — visual spacer (image is absolutely positioned) */}
        <div className="hero-visual" aria-hidden="true" />
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <div className="hero-scroll-mouse" />
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}
