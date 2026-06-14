import './TrustedBy.css';

const PARTNERS = [
  "St. Xavier's Academy",
  "Oakridge International",
  "Birla Institute",
  "DPS Global School",
  "Oxford Prep",
  "Stanford Academic",
  "IIT Delhi Innovate",
  "Vanguard Collegiate",
  "Metro High School",
  "Royal Academy"
];

export default function TrustedBy() {
  // Double the array to ensure smooth infinite marquee scroll
  const doubledPartners = [...PARTNERS, ...PARTNERS];

  return (
    <section className="trusted-by">
      <div className="trusted-by__label">TRUSTED BY LEADERS IN EDUCATION</div>
      <div className="trusted-by__marquee-container">
        <div className="trusted-by__marquee-track">
          {doubledPartners.map((partner, index) => (
            <div key={index} className="trusted-by__partner-item">
              <span className="trusted-by__dot" aria-hidden="true">✦</span>
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
