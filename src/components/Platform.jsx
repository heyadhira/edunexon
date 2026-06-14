import './Platform.css';
import { useScrollReveal } from '../hooks/useAnimations';

const features = [
  {
    icon: '📝',
    title: 'AI Report Cards',
    desc: 'Generate intelligent student reports automatically.',
  },
  {
    icon: '📓',
    title: 'AI Exam Builder',
    desc: 'Create curriculum-based examinations instantly.',
  },
  {
    icon: '🎓',
    title: 'Virtual Classrooms',
    desc: 'Zoom, Meet and Teams integrations for online learning.',
  },
  {
    icon: '🔔',
    title: 'Smart Notifications',
    desc: 'SMS, email and app notifications automatically.',
  },
];

function Platform() {
  const [leftRef, leftVisible] = useScrollReveal(0.15);
  const [rightRef, rightVisible] = useScrollReveal(0.15);

  return (
    <section className="platform" id="platform">
      <div className="section-inner">
        <div className="platform-grid">
          {/* Left — Image */}
          <div
            ref={leftRef}
            className={`platform-image-col reveal-left ${leftVisible ? 'visible' : ''}`}
          >
            <div className="platform-image-glow" aria-hidden="true" />
            <div className="platform-image-wrapper">
              <img
                className="platform-image"
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
                alt="Person using laptop for educational platform"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right — Content */}
          <div
            ref={rightRef}
            className={`platform-content reveal-right ${rightVisible ? 'visible' : ''}`}
          >
            <h2 className="platform-title">
              Built For <span>Modern</span> Educational Organizations
            </h2>
            <p className="platform-subtitle">
              EduNexon helps institutions digitize operations, improve
              communication and automate administrative tasks with AI.
            </p>

            <div className="platform-features">
              {features.map((feature, i) => (
                <div
                  key={feature.title}
                  className={`platform-card delay-${i + 1}`}
                >
                  <span className="platform-card-icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <h3 className="platform-card-title">{feature.title}</h3>
                  <p className="platform-card-desc">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Platform;
