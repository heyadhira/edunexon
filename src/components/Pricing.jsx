import { useScrollReveal } from '../hooks/useAnimations';
import './Pricing.css';

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const plans = [
  {
    name: 'Starter',
    price: '₹4,999',
    period: '/month',
    features: [
      'LMS Module',
      'Student Management',
      'Attendance System',
      'Basic Analytics',
    ],
    cta: 'Get Started',
    ctaStyle: 'cta-solid',
    popular: false,
  },
  {
    name: 'Professional',
    price: '₹12,999',
    period: '/month',
    features: [
      'LMS + ERP + CRM',
      'AI Automation',
      'Mobile Applications',
      'Online Examinations',
    ],
    cta: 'Most Popular',
    ctaStyle: 'cta-solid',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: [
      'Multi Campus',
      'Dedicated Support',
      'Custom Integrations',
      'Advanced Security',
    ],
    cta: 'Contact Sales',
    ctaStyle: 'cta-outline',
    popular: false,
  },
];

function PricingCard({ plan, delay }) {
  return (
    <div
      className={`pricing-card reveal ${delay}${plan.popular ? ' popular' : ''}`}
    >
      {plan.popular && <span className="popular-badge">Popular</span>}

      <h3 className="pricing-plan-name">{plan.name}</h3>

      <div className="pricing-price">
        <span className="pricing-amount">{plan.price}</span>
        {plan.period && <span className="pricing-period">{plan.period}</span>}
      </div>

      <div className="pricing-divider" />

      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature} className="pricing-feature">
            <span className="pricing-check">
              <CheckIcon />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <button className={`pricing-cta ${plan.ctaStyle}`}>
        {plan.cta}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

export default function Pricing() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section className="pricing" id="pricing" ref={sectionRef}>
      <div className={`section-inner${isVisible ? ' visible' : ''}`}>
        {/* Header */}
        <div className={`pricing-header reveal${isVisible ? ' visible' : ''}`}>
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">
            Flexible Plans For Every Institute
          </h2>
          <p className="section-subtitle">
            Transparent pricing that scales with your institution. No hidden fees, no surprises.
          </p>
        </div>

        {/* Cards */}
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              delay={isVisible ? `visible delay-${i + 2}` : ''}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
