import { useScrollReveal } from '../hooks/useAnimations';
import './BuiltFor.css';

const SECTORS = [
  {
    icon: '🏫',
    title: 'Schools (K-12)',
    desc: 'Automate attendance, grading sheets, parent notifications, board registration records, and student profiles.',
    badge: 'K-12'
  },
  {
    icon: '🏛️',
    title: 'Colleges',
    desc: 'Handle multiple departments, semester schedules, credit mapping, library management, and hostel allocations.',
    badge: 'UG/PG'
  },
  {
    icon: '🎓',
    title: 'Universities',
    desc: 'Scale across multiple campuses, coordinate advanced research indices, alumni tracking, and central finance databases.',
    badge: 'Enterprise'
  },
  {
    icon: '✍️',
    title: 'Coaching Institutes',
    desc: 'Manage batches, design online mock test series, automate fee receipts, and analyze competitive exam performance.',
    badge: 'Coaching'
  }
];

export default function BuiltFor() {
  const [headerRef, headerVisible] = useScrollReveal(0.15);
  const [gridRef, gridVisible] = useScrollReveal(0.1);

  return (
    <section className="built-for" id="built-for">
      <div className="section-inner">
        {/* Header */}
        <div
          ref={headerRef}
          className={`built-for__header reveal ${headerVisible ? 'visible' : ''}`}
        >
          <span className="eyebrow">WHO WE SERVE</span>
          <h2 className="section-title">Built For Every Academic Scale</h2>
          <p className="section-subtitle">
            EduNexon adaptively configures its modular LMS, SIS, and ERP tools to fit your specific institutional framework.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="built-for__grid"
        >
          {SECTORS.map((sector, index) => (
            <div
              key={sector.title}
              className={`built-for__card reveal ${gridVisible ? 'visible' : ''} delay-${index + 1}`}
            >
              <div className="built-for__card-content">
                <span className="built-for__badge">{sector.badge}</span>
                <div className="built-for__icon" aria-hidden="true">
                  {sector.icon}
                </div>
                <h3 className="built-for__card-title">{sector.title}</h3>
                <p className="built-for__card-desc">{sector.desc}</p>
              </div>
              <div className="built-for__hover-bg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
