import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { salonData } from '../data/salonData';

export const LocationPage: React.FC = () => {
  return (
    <>
      <section className="band-dark" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <span className="eyebrow">Visit Us in Hyderabad</span>
          <h1 className="section-title" style={{ color: '#FAF6F0' }}>
            Location &amp; Opening Hours
          </h1>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Conveniently located in Pipeline Colony, Suchitra (Praga Tools Colony, Jeedimetla).
          </p>
        </div>
      </section>

      <section className="band-ivory section-pad" style={{ paddingTop: 48 }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
          <div className="panel-card">
            <h2 className="font-serif" style={{ fontSize: '1.9rem', margin: '0 0 18px' }}>
              Salon Address &amp; Directions
            </h2>
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <MapPin size={20} color="#6E1423" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <strong>{salonData.brand.name}</strong>
                <p style={{ margin: '4px 0', color: 'var(--text-dark-muted)' }}>{salonData.contact.address}</p>
                <span style={{ fontSize: '0.84rem', color: 'var(--bg-crimson)', fontWeight: 600 }}>
                  Plus Code: {salonData.contact.plusCode}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginBottom: 22 }}>
              <Phone size={20} color="#6E1423" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <a href={salonData.contact.phoneHref} style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                  {salonData.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href={salonData.contact.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-crimson"
              style={{ marginBottom: 24 }}
            >
              Open in Google Maps
              <ExternalLink size={16} />
            </a>

            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--crimson-border)' }}>
              <img
                src="/images/royal-vision-exterior-street-01.jpg"
                alt="Street view outside Royal Vision Salon in Pipeline Colony, Suchitra"
                loading="lazy"
                style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
              />
              <div style={{ padding: '10px 14px', fontSize: '0.82rem', background: 'var(--bg-ivory-soft)' }}>
                Street View: Pipeline Colony main road (near OM Medical &amp; General and Cafe Rajkamal).
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <Clock size={20} color="#6E1423" />
                <h2 className="font-serif" style={{ fontSize: '1.8rem', margin: 0 }}>
                  Opening Hours
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {salonData.hours.map((item) => (
                  <div
                    key={item.day}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingBottom: 10,
                      borderBottom: '1px solid rgba(30,24,26,0.08)',
                      fontSize: '0.94rem',
                    }}
                  >
                    <strong>{item.day}</strong>
                    <span style={{ color: 'var(--bg-crimson)', fontWeight: 600 }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h3 className="font-serif" style={{ fontSize: '1.5rem', margin: '0 0 12px' }}>
                Amenities &amp; Accessibility
              </h3>
              <ul style={{ margin: '0 0 12px', paddingLeft: 18, color: 'var(--text-dark-muted)', fontSize: '0.92rem' }}>
                {salonData.contact.amenities.map((a) => (
                  <li key={a} style={{ marginBottom: 6 }}>
                    {a}
                  </li>
                ))}
              </ul>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-dark-muted)' }}>
                {salonData.contact.accessibilityNote}
              </p>
            </div>
          </div>
        </div>

        <div className="container" style={{ marginTop: 32 }}>
          <div className="panel-card" style={{ padding: 12 }}>
            <iframe
              title="Royal Vision Salon Google Map"
              src={salonData.contact.googleMapsEmbedUrl}
              width="100%"
              height="360"
              style={{ border: 0, borderRadius: 'var(--radius-md)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};
