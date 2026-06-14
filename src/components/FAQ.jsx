import { useState } from 'react';
import { useScrollReveal } from '../hooks/useAnimations';
import './FAQ.css';

const FAQS = [
  {
    q: "Is EduNexon compliant with national/international education boards?",
    a: "Yes, EduNexon is fully compliant with CBSE, ICSE, and state boards, as well as IB and IGCSE international curricula. Grading schemas, report templates, and academic records are completely customizable."
  },
  {
    q: "Can we migrate our existing data from other school software?",
    a: "Absolutely. Our engineering team manages the entire onboarding process. We securely import student profiles, staff logs, historical gradebooks, fee structures, and media from your legacy ERP/LMS platforms."
  },
  {
    q: "How secure is student and institutional data?",
    a: "Data security is our top priority. EduNexon implements AES-256 encryption at rest and TLS 1.3 in transit. We maintain strictly compliance with GDPR guidelines and host all applications in highly redundant, ISO-certified server facilities."
  },
  {
    q: "Does the system support offline operations?",
    a: "Yes, our native mobile applications support offline caching. Teachers can record student attendance, log classroom grades, and view schedules without active internet. The data syncs automatically once reconnected."
  },
  {
    q: "What training and ongoing support do you offer?",
    a: "We offer hands-on, on-site onboarding for your staff, along with a library of video guides and documents. Standard support tickets are resolved in hours, and Professional/Enterprise plans include a dedicated Account Manager via active phone and chat."
  }
];

function FAQItem({ faq, isOpen, toggleOpen, index }) {
  return (
    <div className={`faq__item ${isOpen ? 'active' : ''}`}>
      <button 
        className="faq__question"
        onClick={toggleOpen}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="faq__question-text">{faq.q}</span>
        <span className="faq__icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </span>
      </button>
      <div 
        id={`faq-answer-${index}`}
        className="faq__answer-wrapper"
        style={{ height: isOpen ? 'auto' : 0 }}
      >
        <div className="faq__answer">
          <p>{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [headerRef, headerVisible] = useScrollReveal(0.15);
  const [listRef, listVisible] = useScrollReveal(0.1);
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="section-inner">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`faq__header reveal ${headerVisible ? 'visible' : ''}`}
        >
          <span className="eyebrow">SUPPORT CENTER</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find answers to common questions about EduNexon's security, onboarding, pricing, and system modules.
          </p>
        </div>

        {/* List */}
        <div 
          ref={listRef}
          className={`faq__list reveal ${listVisible ? 'visible' : ''}`}
        >
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              toggleOpen={() => handleToggle(i)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
