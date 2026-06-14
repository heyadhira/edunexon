import { useState } from 'react';
import { useScrollReveal } from '../hooks/useAnimations';
import './Contact.css';

function Contact() {
  const [sectionRef, sectionVisible] = useScrollReveal(0.1);
  const [formRef, formVisible] = useScrollReveal(0.15);

  const [formData, setFormData] = useState({
    name: '',
    institute: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Target WhatsApp number: +91 91098 68183 (91 is country code)
    const whatsappNumber = '919109868183';
    
    // Structure a clean text layout with emojis for readability
    const messageText = 
      `*New Demo Booking on EduNexon* 📚\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `🏢 *Institute:* ${formData.institute}\n` +
      `✉️ *Email:* ${formData.email}\n` +
      `📞 *Phone:* ${formData.phone || 'N/A'}\n` +
      `⚙️ *Service Interest:* ${formData.service.toUpperCase()}\n` +
      `📝 *Project details:* ${formData.message || 'N/A'}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    // Open WhatsApp Click to Chat
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-inner contact-inner">
        {/* ── Left Column ── */}
        <div
          ref={sectionRef}
          className={`contact-info reveal-left ${sectionVisible ? 'visible' : ''}`}
        >
          <span className="eyebrow">Get Started</span>
          <h2 className="contact-title">Book Your Free Demo</h2>
          <p className="contact-description">
            Discover how EduNexon can transform your institution with
            AI-powered automation and digital management tools.
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4l-10 8L2 4" />
                </svg>
              </div>
              <div>
                <span className="contact-detail-label">Email</span>
                <span className="contact-detail-value">hello@edunexon.com</span>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <div>
                <span className="contact-detail-label">Phone</span>
                <span className="contact-detail-value">+91 98765 43210</span>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">India — Serving Worldwide</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Column: Form ── */}
        <div
          ref={formRef}
          className={`contact-form-wrapper reveal-right ${formVisible ? 'visible' : ''}`}
        >
          <form className="contact-form" onSubmit={handleSubmit} autoComplete="off">
            <div className="form-row">
              <div className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}>
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                />
              </div>
              <div className={`form-group ${focusedField === 'institute' ? 'focused' : ''}`}>
                <label htmlFor="institute">Institute Name</label>
                <input
                  type="text"
                  id="institute"
                  name="institute"
                  placeholder="Your Institution"
                  value={formData.institute}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('institute')}
                  onBlur={() => setFocusedField(null)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                />
              </div>
              <div className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+91 12345 67890"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            <div className={`form-group ${focusedField === 'service' ? 'focused' : ''}`}>
              <label htmlFor="service">Select Service</label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                onFocus={() => setFocusedField('service')}
                onBlur={() => setFocusedField(null)}
                required
              >
                <option value="" disabled>Choose a service</option>
                <option value="lms">LMS</option>
                <option value="erp">ERP</option>
                <option value="crm">CRM</option>
                <option value="full-platform">Full Platform</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}>
              <label htmlFor="message">Tell us about your project</label>
              <textarea
                id="message"
                name="message"
                placeholder="Share your requirements and goals..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Inquiry
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
