import React, { useState } from 'react';
import { CheckCircle2, Instagram, MessageCircle, Phone } from 'lucide-react';
import { salonData } from '../data/salonData';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', topic: 'General Inquiry', message: '' });

  const whatsappUrl = `https://wa.me/${salonData.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Royal Vision Salon, my name is ${form.name || 'a guest'}. I have a question about ${form.topic}.`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="band-dark" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="section-title" style={{ color: '#FAF6F0' }}>
            Contact Royal Vision Salon
          </h1>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Reach us directly by phone or WhatsApp for bridal home service inquiries, same-day haircuts, or family bookings.
          </p>
        </div>
      </section>

      <section className="band-ivory section-pad" style={{ paddingTop: 48 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 32, alignItems: 'start' }}>
          <div className="panel-card">
            <h2 className="font-serif" style={{ fontSize: '1.85rem', margin: '0 0 18px' }}>
              Direct Channels
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)', textTransform: 'uppercase' }}>Phone</div>
                <a href={salonData.contact.phoneHref} style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--bg-crimson)' }}>
                  {salonData.contact.phoneDisplay}
                </a>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)', textTransform: 'uppercase' }}>WhatsApp</div>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-crimson" style={{ marginTop: 6 }}>
                  <MessageCircle size={17} /> Chat on WhatsApp
                </a>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)', textTransform: 'uppercase' }}>Social Links (Placeholders)</div>
                <p style={{ margin: '4px 0', fontSize: '0.9rem' }}>
                  <Instagram size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  {salonData.contact.socials.instagramHandle}
                </p>
                <p style={{ margin: '4px 0', fontSize: '0.9rem', color: 'var(--text-dark-muted)' }}>
                  Facebook: {salonData.contact.socials.facebookLabel}
                </p>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)', textTransform: 'uppercase' }}>Email (Placeholder)</div>
                <p style={{ margin: '4px 0', fontSize: '0.9rem' }}>{salonData.contact.emailPlaceholder}</p>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <h2 className="font-serif" style={{ fontSize: '1.85rem', margin: '0 0 8px' }}>
              Send a Quick Message
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)', margin: '0 0 20px' }}>
              This demo form prepares your inquiry. For immediate confirmation, call{' '}
              <a href={salonData.contact.phoneHref} style={{ fontWeight: 600, color: 'var(--bg-crimson)' }}>
                {salonData.contact.phoneDisplay}
              </a>.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: 24,
                  borderRadius: 'var(--radius-md)',
                  background: '#ecfdf5',
                  border: '1px solid #a7f3d0',
                  color: '#065f46',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, marginBottom: 8 }}>
                  <CheckCircle2 size={20} /> Demo Inquiry Recorded
                </div>
                <p style={{ margin: '0 0 14px', fontSize: '0.92rem' }}>
                  Thank you, {form.name}! Since this is a static demo website, you can also tap below to send your message directly via WhatsApp.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-crimson">
                    Send on WhatsApp
                  </a>
                  <button type="button" className="btn btn-outline-dark" onClick={() => setSubmitted(false)}>
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    required
                    className="form-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    required
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 98490 XXXXX"
                  />
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-topic">Inquiry Topic</label>
                  <select
                    id="contact-topic"
                    className="form-select"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    <option>General Inquiry</option>
                    <option>Bridal Makeup &amp; Home Service</option>
                    <option>Haircut, Hair Spa &amp; Styling</option>
                    <option>Facial, Threading &amp; Pedicure</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label" htmlFor="contact-msg">Message</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    className="form-textarea"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred date, service details, or questions..."
                  />
                </div>
                <div className="form-group full">
                  <button type="submit" className="btn btn-crimson">
                    <Phone size={16} /> Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
