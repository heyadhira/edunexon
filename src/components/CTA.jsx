import { useScrollReveal } from '../hooks/useAnimations';
import './CTA.css';

export default function CTA() {
  const [sectionRef, isVisible] = useScrollReveal(0.15);

  return (
    <section className="cta" id="cta" ref={sectionRef}>
      <div className={`section-inner cta__inner reveal ${isVisible ? 'visible' : ''}`}>
        {/* Glow Effects */}
        <div className="cta__glow" aria-hidden="true" />
        
        {/* Content */}
        <div className="cta__content">
          <h2 className="cta__title">
            Ready to Revolutionize Your Institution?
          </h2>
          <p className="cta__subtitle">
            Join hundreds of forward-thinking schools, colleges, and coaching centers that leverage EduNexon to automate operations, boost efficiency, and empower learners.
          </p>
          <div className="cta__buttons">
            <a href="#contact" className="btn-primary">
              Book a Free Demo
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn-ghost">
              Speak to Advisors
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
