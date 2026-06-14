import { useScrollReveal } from '../hooks/useAnimations';
import './Features.css';

const features = [
  {
    emoji: '📚',
    title: 'Learning Management',
    desc: 'Manage courses, assignments, quizzes, attendance and digital classrooms.',
  },
  {
    emoji: '🏢',
    title: 'ERP Management',
    desc: 'Payroll, accounting, HR, inventory and financial management tools.',
  },
  {
    emoji: '📋',
    title: 'Admissions CRM',
    desc: 'Capture leads, automate admissions and parent communication workflows.',
  },
  {
    emoji: '🤖',
    title: 'AI Automation',
    desc: 'Generate report cards, exam papers and smart academic analytics instantly.',
  },
  {
    emoji: '📱',
    title: 'Mobile Apps',
    desc: 'Dedicated apps for parents, teachers, students and administrators.',
  },
  {
    emoji: '💳',
    title: 'Fee Collection',
    desc: 'Online payments, invoices, reminders and financial reconciliation.',
  },
  {
    emoji: '📊',
    title: 'Analytics Dashboard',
    desc: 'Real-time analytics for academics, finance and operations.',
  },
  {
    emoji: '🌐',
    title: 'Multi Campus',
    desc: 'Manage multiple branches, schools and campuses from one dashboard.',
  },
];

export default function Features() {
  const [headerRef, headerVisible] = useScrollReveal(0.15);
  const [gridRef, gridVisible] = useScrollReveal(0.1);

  return (
    <section className="features" id="features">
      <div className="section-inner">
        {/* ── Header ── */}
        <div
          ref={headerRef}
          className={`features-header reveal ${headerVisible ? 'visible' : ''}`}
        >
          <span className="eyebrow">Features</span>
          <h2 className="section-title">Everything Your Institute Needs</h2>
          <p className="section-subtitle">
            Built for modern educational organizations with powerful tools,
            automation and AI-driven workflows.
          </p>
        </div>

        {/* ── Card Grid ── */}
        <div
          ref={gridRef}
          className="features-grid"
        >
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`feature-card reveal ${gridVisible ? 'visible' : ''} delay-${i + 1}`}
            >
              <div className="feature-icon" aria-hidden="true">
                {f.emoji}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
