import { useScrollReveal } from '../hooks/useAnimations';
import './AboutUs.css';

const VALUES = [
  {
    icon: '💡',
    title: 'Pioneering Innovation',
    desc: 'Constantly engineering state-of-the-art AI models and operational workflows to keep your institution years ahead.'
  },
  {
    icon: '🛡️',
    title: 'Uncompromising Security',
    desc: 'Protecting student records and administrative data with modern encryption standards and privacy compliances.'
  },
  {
    icon: '🚀',
    title: 'Educational Equity',
    desc: 'Creating accessible, user-friendly portals for schools of all budgets, sizes, and technical expertise levels.'
  },
  {
    icon: '🤝',
    title: 'Teacher-Centricity',
    desc: 'Minimizing repetitive paperwork and grading chores so teachers can refocus entirely on classroom instruction.'
  }
];

const MILESTONES = [
  {
    year: '2023',
    title: 'Founding Vision',
    desc: 'EduNexon was established by educational researchers and software architects to bridge the administration gap.'
  },
  {
    year: '2024',
    title: 'Ecosystem Launch',
    desc: 'Released the core SIS, LMS, and ERP portals, registering over 80+ universities and schools in India.'
  },
  {
    year: '2025',
    title: 'Cognitive AI Upgrade',
    desc: 'Integrated AI grading assistants and smart scheduling modules, cutting admin overhead by 40%.'
  },
  {
    year: '2026',
    title: 'EduNexon 2.0 Global',
    desc: 'Serving 500+ institutes globally with high availability systems and real-time localized dashboard suites.'
  }
];

const TEAM = [
  {
    name: 'Dr. Aryan Sen',
    role: 'CEO & Founder',
    bio: 'Former university dean with 15+ years in educational research and SaaS deployment frameworks.',
    avatar: '👨‍💼'
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Product Officer',
    bio: 'UX specialist obsessed with designing modern, clutter-free interfaces for admins and kids alike.',
    avatar: '👩‍💼'
  },
  {
    name: 'Rohan Das',
    role: 'VP of Engineering',
    bio: 'Infrastructure architect previously scaling high-traffic cloud databases and data encryption protocols.',
    avatar: '👨‍💻'
  }
];

export default function AboutUs() {
  const [visionRef, visionVisible] = useScrollReveal(0.1);
  const [valuesRef, valuesVisible] = useScrollReveal(0.1);
  const [timelineRef, timelineVisible] = useScrollReveal(0.1);
  const [teamRef, teamVisible] = useScrollReveal(0.1);

  return (
    <div className="about-page">
      {/* ── Page Header ── */}
      <header className="about-hero">
        <div className="about-hero__glow" aria-hidden="true" />
        <div className="section-inner about-hero__inner">
          <span className="eyebrow">OUR STORY</span>
          <h1 className="about-hero__title">
            Redefining the Academic Horizon
          </h1>
          <p className="about-hero__desc">
            We build tools that simplify operations, unleash creative teaching, and securely scale educational ecosystems.
          </p>
        </div>
      </header>

      {/* ── Vision Section ── */}
      <section ref={visionRef} className={`about-vision reveal ${visionVisible ? 'visible' : ''}`}>
        <div className="section-inner about-vision__grid">
          <div className="about-vision__content">
            <h2 className="about-vision__title">Our Core Mission</h2>
            <p className="about-vision__text">
              EduNexon was born out of a simple observation: educational institutions are bogged down by disjointed legacy systems. Administrative workloads force teachers to spend less time teaching and more time filling records.
            </p>
            <p className="about-vision__text">
              We decided to create a single, unified database that brings LMS, ERP, CRM, and SIS together. Leveraging modern AI systems, we help institutions auto-build grading scripts, schedule complex timetables in seconds, and secure operations.
            </p>
          </div>
          <div className="about-vision__card">
            <div className="about-vision__stat-badge">THE GOAL</div>
            <div className="about-vision__card-quote">
              "To return 100 Million hours of classroom prep and bureaucratic workload back to educators worldwide."
            </div>
          </div>
        </div>
      </section>

      {/* ── Values Grid ── */}
      <section ref={valuesRef} className={`about-values reveal ${valuesVisible ? 'visible' : ''}`}>
        <div className="section-inner">
          <h2 className="section-title text-center">Our Core Values</h2>
          <div className="about-values__grid">
            {VALUES.map((val) => (
              <div key={val.title} className="about-values__card">
                <span className="about-values__icon" aria-hidden="true">{val.icon}</span>
                <h3 className="about-values__card-title">{val.title}</h3>
                <p className="about-values__card-desc">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline Milestone ── */}
      <section ref={timelineRef} className={`about-timeline reveal ${timelineVisible ? 'visible' : ''}`}>
        <div className="section-inner">
          <h2 className="section-title text-center">Journey Milestones</h2>
          <div className="about-timeline__container">
            <div className="about-timeline__line" />
            {MILESTONES.map((item, index) => (
              <div key={item.year} className={`about-timeline__item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="about-timeline__dot" />
                <div className="about-timeline__card">
                  <div className="about-timeline__year">{item.year}</div>
                  <h3 className="about-timeline__item-title">{item.title}</h3>
                  <p className="about-timeline__item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership Team ── */}
      <section ref={teamRef} className={`about-team reveal ${teamVisible ? 'visible' : ''}`}>
        <div className="section-inner">
          <h2 className="section-title text-center">Our Leadership</h2>
          <div className="about-team__grid">
            {TEAM.map((member) => (
              <div key={member.name} className="about-team__card">
                <div className="about-team__avatar" aria-hidden="true">{member.avatar}</div>
                <h3 className="about-team__name">{member.name}</h3>
                <div className="about-team__role">{member.role}</div>
                <p className="about-team__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
