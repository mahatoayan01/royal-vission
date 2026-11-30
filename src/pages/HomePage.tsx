import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import { salonData, ServiceCategory, ServiceItem } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const HomePage: React.FC = () => {
  const { addService, isServiceSelected } = useSalon();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Bridal & Makeup');
  const [openFaqId, setOpenFaqId] = useState<string>(salonData.faqs[0].id);

  const categoryServices = salonData.services.filter((s) => s.category === activeCategory);
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);
  const previewService =
    hoveredService && hoveredService.category === activeCategory
      ? hoveredService
      : categoryServices[0] || salonData.services[0];

  return (
    <>
      {/* 1. OBSIDIAN-TO-CRIMSON EDITORIAL HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} />
              {salonData.brand.tagline}
            </span>
            <h1 className="hero-title">
              Unhurried Care. <em>Royal Craft.</em>
            </h1>
            <p className="hero-lead">{salonData.brand.heroDescription}</p>

            <div className="hero-cta-row">
              <Link to="/book" className="btn btn-gold">
                Book Appointment
                <ArrowRight size={17} />
              </Link>
              <Link to="/services" className="btn btn-outline-gold">
                Explore Services Menu
              </Link>
            </div>

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <span className="hero-meta-val">{salonData.brand.rating} ★</span>
                <span className="hero-meta-label">{salonData.brand.reviewCount} Google Reviews</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-val">9 AM – 9 PM</span>
                <span className="hero-meta-label">Open All 7 Days</span>
              </div>
              <div className="hero-meta-item">
                <span className="hero-meta-val">Suchitra</span>
                <span className="hero-meta-label">Pipeline Colony, Hyderabad</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-arch-frame">
              <img
                src="/images/royal-vision-lounge-mandala-01.jpg"
                alt="Royal Vision Salon waiting lounge with crimson and gold mandala feature wall"
              />
            </div>

            {/* Rotating Circular Seal */}
            <svg className="rotating-seal" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path
                  id="sealPath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <circle cx="60" cy="60" r="56" fill="rgba(15,11,12,0.75)" stroke="#C9A14A" strokeWidth="1" />
              <text fill="#E2C175" fontSize="9.5" fontWeight="600" letterSpacing="2.4">
                <textPath href="#sealPath">
                  4.9 ★ RATED • FAMILY SALOON • HYDERABAD •
                </textPath>
              </text>
            </svg>

            {/* Floating Glassmorphic Trust Pill */}
            <div className="hero-floating-pill">
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 999,
                  background: 'var(--bg-crimson)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-bright)',
                }}
              >
                <Star size={18} fill="currentColor" />
              </div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FAF6F0' }}>
                  4.9 ★ on Google Maps
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-light-muted)' }}>
                  47 five-star reviews · Wedding Home Services
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WARM IVORY STORY & PHILOSOPHY */}
      <section className="band-ivory section-pad">
        <div className="container story-grid">
          <div className="story-collage">
            <div className="story-main-arch">
              <img
                src="/images/royal-vision-pedicure-spa-01.jpg"
                alt="Royal Vision Salon luxury pedicure spa chair with floating rose petals"
                loading="lazy"
              />
            </div>
            <div className="story-inset-card">
              <img
                src="/images/royal-vision-styling-floor-01.jpg"
                alt="Main hair styling floor with hydraulic chairs and full-length mirrors"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <span className="eyebrow eyebrow-dark">About Royal Vision</span>
            <h2 className="section-title">
              Patience, Warmth &amp; Zero Rush — Even at Closing Time.
            </h2>
            <p style={{ color: 'var(--text-dark-muted)', marginBottom: 16 }}>
              {salonData.brand.aboutStory}
            </p>

            <div className="story-highlights">
              <div className="story-highlight-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>Family &amp; Kid Friendly</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-dark-muted)' }}>
                  Women, men &amp; children welcomed warmly in Pipeline Colony.
                </span>
              </div>
              <div className="story-highlight-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>Bridal Home Services</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-dark-muted)' }}>
                  Wedding makeup &amp; floral hairdos at your venue or in-salon.
                </span>
              </div>
              <div className="story-highlight-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>Skin-Type Guidance</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-dark-muted)' }}>
                  Facials tailored to your skin type, never one-size-fits-all.
                </span>
              </div>
              <div className="story-highlight-box">
                <strong style={{ display: 'block', marginBottom: 4 }}>Easy Digital Payments</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-dark-muted)' }}>
                  Google Pay, NFC, Debit &amp; Credit cards accepted at salon.
                </span>
              </div>
            </div>

            <Link to="/location" className="btn btn-crimson">
              Visit Suchitra Salon
              <MapPin size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. OBSIDIAN SIGNATURE MENU WITH HAIRLINE ROWS & HOVER PREVIEW */}
      <section className="band-dark section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 18, alignItems: 'flex-end' }}>
            <div>
              <span className="eyebrow">Curated Service Menu</span>
              <h2 className="section-title" style={{ color: '#FAF6F0' }}>
                Signature Treatments
              </h2>
              <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
                Hover or tap any service to preview it. Prices shown are editable starting estimates.
              </p>
            </div>
            <Link to="/services" className="btn btn-outline-gold">
              Full Services &amp; Filters
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Service categories">
            {salonData.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`menu-tab-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setHoveredService(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="menu-split">
            <div className="hairline-list">
              {categoryServices.map((srv) => {
                const active = previewService?.id === srv.id;
                const added = isServiceSelected(srv.id);
                return (
                  <div
                    key={srv.id}
                    className={`hairline-row ${active ? 'active' : ''}`}
                    onMouseEnter={() => setHoveredService(srv)}
                    onClick={() => setHoveredService(srv)}
                  >
                    <div>
                      <h3 className="hairline-row-title">{srv.name}</h3>
                      <p className="hairline-row-desc">{srv.description}</p>
                    </div>
                    <div className="hairline-row-meta">
                      <span className="hairline-price">{srv.priceLabel}</span>
                      <span className="hairline-duration">{srv.duration}</span>
                      <div style={{ marginTop: 8 }}>
                        <button
                          type="button"
                          className="btn btn-outline-gold"
                          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            addService(srv);
                          }}
                        >
                          {added ? (
                            <>
                              <Check size={13} /> Added
                            </>
                          ) : (
                            <>
                              <Plus size={13} /> Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {previewService && (
              <div className="menu-preview-card">
                <div className="menu-preview-img-wrap">
                  <img src={previewService.image} alt={previewService.alt} loading="lazy" />
                  {previewService.sampleImage && (
                    <span className="sample-badge">Sample Service Photo</span>
                  )}
                </div>
                <div className="menu-preview-body">
                  <span className="eyebrow">{previewService.category}</span>
                  <h3 className="font-serif" style={{ fontSize: '1.6rem', margin: '6px 0 8px' }}>
                    {previewService.name}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light-muted)', margin: '0 0 16px' }}>
                    {previewService.description}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div>
                      <div style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>{previewService.priceLabel}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-light-muted)' }}>{previewService.duration}</div>
                    </div>
                    <Link
                      to="/book"
                      onClick={() => addService(previewService)}
                      className="btn btn-gold"
                      style={{ padding: '10px 18px', fontSize: '0.85rem' }}
                    >
                      Book This
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. WARM IVORY BRIDAL & HOME SERVICE RITUAL TIMELINE */}
      <section className="band-ivory section-pad">
        <div className="container">
          <span className="eyebrow eyebrow-dark">Bridal &amp; Festive Craft</span>
          <h2 className="section-title">South Indian Bridal &amp; Home Services</h2>
          <p className="section-subtitle" style={{ color: 'var(--text-dark-muted)' }}>
            From traditional jasmine gajra and orchid braids to wedding-morning home services by Jyothi and Gayatri.
          </p>

          <div className="ritual-grid">
            {[
              {
                num: '01',
                title: 'Skin & Hair Consult',
                desc: 'We assess your skin type and hair texture so every product and pin suits you comfortably.',
              },
              {
                num: '02',
                title: 'Look & Drape Planning',
                desc: 'Coordinate makeup tones, saree drape, and floral braid accents—jasmine gajra or orchids.',
              },
              {
                num: '03',
                title: 'In-Salon or Home Service',
                desc: 'Book our wedding specialists at your venue/home or visit our Suchitra studio.',
              },
              {
                num: '04',
                title: 'Family Ready Together',
                desc: 'Moms, grooms, and kids get unhurried haircuts, pedicures, and facials under one roof.',
              },
            ].map((step) => (
              <div key={step.num} className="ritual-step">
                <div className="ritual-num">{step.num}</div>
                <h3 className="font-serif" style={{ fontSize: '1.38rem', margin: '0 0 8px' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bridal-showcase-pair">
            <div className="bridal-photo-card">
              <img
                src="/images/royal-vision-bridal-braid-orchids-01.jpg"
                alt="Bridal braided hairdo with pink orchids and pearls at Royal Vision Salon"
                loading="lazy"
              />
              <div className="bridal-photo-caption">
                <strong>Real Salon Work:</strong> Bridal braided hairdo with pink orchids &amp; pearl pins
              </div>
            </div>
            <div className="bridal-photo-card">
              <img
                src="/images/royal-vision-bridal-braid-gajra-01.jpg"
                alt="Traditional South Indian bridal hairdo with white jasmine gajra"
                loading="lazy"
              />
              <div className="bridal-photo-caption">
                <strong>Real Salon Work:</strong> Classic South Indian jasmine (gajra) bridal braid
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEEP CRIMSON PACKAGES & OFFERS (EDITABLE PLACEHOLDERS) */}
      <section className="band-crimson section-pad">
        <div className="container">
          <span className="eyebrow">Packages &amp; Offers</span>
          <h2 className="section-title" style={{ color: '#FAF6F0' }}>
            Customizable Salon Packages
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Package names and starting prices below are editable placeholders—call{' '}
            {salonData.contact.phoneDisplay} for exact bridal and family quotes.
          </p>

          <div className="packages-grid">
            {salonData.packages.map((pkg) => (
              <div key={pkg.id} className="package-card">
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: 999,
                      border: '1px solid var(--gold-border)',
                      color: 'var(--gold-bright)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      marginBottom: 14,
                    }}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className="font-serif" style={{ fontSize: '1.65rem', margin: '0 0 8px' }}>
                    {pkg.name}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light-muted)', margin: 0 }}>
                    {pkg.subtitle}
                  </p>
                  <ul className="package-list">
                    {pkg.includes.map((line) => (
                      <li key={line}>
                        <Check size={16} color="#E2C175" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div style={{ fontWeight: 700, color: 'var(--gold-bright)', marginBottom: 14 }}>
                    {pkg.priceLabel}
                  </div>
                  <Link to="/book" className="btn btn-gold" style={{ width: '100%' }}>
                    Inquire / Book Package
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WARM IVORY WORK GALLERY & INSTAGRAM SHOWCASE */}
      <section className="band-ivory section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'flex-end' }}>
            <div>
              <span className="eyebrow eyebrow-dark">Inside Royal Vision</span>
              <h2 className="section-title">Real Salon Gallery</h2>
              <p className="section-subtitle" style={{ color: 'var(--text-dark-muted)' }}>
                Authentic photos from our Google Maps listing—our crimson-gold lounge, pedicure spa, styling floor, and bridal hairdos.
              </p>
            </div>
            <a
              href={salonData.contact.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              More Photos on Maps
            </a>
          </div>

          <div className="gallery-grid">
            {salonData.gallery.map((item) => (
              <figure key={item.src} className="gallery-tile" style={{ margin: 0 }}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </figure>
            ))}
          </div>

          {/* Instagram Section */}
          <div style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid var(--crimson-border)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14, alignItems: 'center' }}>
              <div>
                <span className="eyebrow eyebrow-dark">
                  <Instagram size={14} /> Instagram Showcase
                </span>
                <h3 className="font-serif" style={{ fontSize: '2rem', margin: '6px 0 4px' }}>
                  {salonData.contact.socials.instagramHandle}
                </h3>
              </div>
              <a
                href={salonData.contact.socials.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark"
              >
                Follow Placeholder Link
              </a>
            </div>

            <div className="gallery-grid" style={{ marginTop: 22 }}>
              {salonData.instagramFeed.map((post) => (
                <div
                  key={post.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--crimson-border)',
                  }}
                >
                  <div style={{ aspectRatio: '1 / 1', overflow: 'hidden' }}>
                    <img
                      src={post.image}
                      alt={post.alt}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <p style={{ padding: 14, margin: 0, fontSize: '0.84rem', color: 'var(--text-dark-muted)' }}>
                    {post.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OBSIDIAN MEET THE TEAM (REAL STAFF NAMED IN GOOGLE REVIEWS) */}
      <section className="band-dark section-pad">
        <div className="container">
          <span className="eyebrow">Fusion of Professionals</span>
          <h2 className="section-title" style={{ color: '#FAF6F0' }}>
            Meet the Specialists Named by Our Clients
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Every specialist below is directly praised in Royal Vision Salon’s verified Google Maps reviews.
          </p>

          <div className="team-grid">
            {salonData.team.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-monogram" aria-hidden="true">
                  {member.initials}
                </div>
                <h3 className="font-serif" style={{ fontSize: '1.5rem', margin: '0 0 6px', color: '#FAF6F0' }}>
                  {member.name}
                </h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 600, marginBottom: 10 }}>
                  {member.specialty}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-light-muted)', margin: 0 }}>
                  {member.reviewNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WARM IVORY REAL GOOGLE MAPS REVIEWS */}
      <section className="band-ivory-soft section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'flex-end' }}>
            <div>
              <span className="eyebrow eyebrow-dark">Verified Google Maps Reviews</span>
              <h2 className="section-title">
                Rated {salonData.brand.rating} ★ Across {salonData.brand.reviewCount} Reviews
              </h2>
              <p className="section-subtitle" style={{ color: 'var(--text-dark-muted)' }}>
                {salonData.brand.ratingBreakdown}
              </p>
            </div>
            <a
              href={salonData.contact.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-crimson"
            >
              Read All on Google Maps
            </a>
          </div>

          <div className="reviews-grid">
            {salonData.reviews.slice(0, 6).map((rev) => (
              <article key={rev.id} className="review-card">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#D97706', marginBottom: 10 }}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p style={{ fontSize: '0.92rem', margin: '0 0 12px', color: 'var(--text-dark)' }}>
                    “{rev.text}”
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {rev.servicesMentioned.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.74rem',
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: 'var(--bg-ivory-soft)',
                          color: 'var(--bg-crimson)',
                          fontWeight: 600,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ borderTop: '1px solid rgba(30,24,26,0.08)', paddingTop: 12 }}>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>{rev.author}</strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>{rev.dateLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. OBSIDIAN FAQ & QUICK BOOKING CONCIERGE */}
      <section className="band-dark section-pad">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 42, alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title" style={{ color: '#FAF6F0' }}>
              Good to Know Before You Visit
            </h2>
            <div className="faq-list">
              {salonData.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && <div className="faq-body">{faq.answer}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              background: 'radial-gradient(circle at top right, #6E1423, #1D060B)',
              border: '1px solid var(--gold-border)',
              borderRadius: 'var(--radius-lg)',
              padding: 32,
              boxShadow: 'var(--shadow-dark)',
            }}
          >
            <span className="eyebrow">Reserve Your Moment</span>
            <h3 className="font-serif" style={{ fontSize: '2.1rem', margin: '10px 0 12px', color: '#FAF6F0' }}>
              Ready for Your Salon Visit?
            </h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.94rem', marginBottom: 22 }}>
              Choose your preferred date, time slot, and specialist (Jyothi, Gayatri, Pavni, Bhanu, or Nikitha), or book bridal home services.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24, fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Clock size={17} color="#E2C175" />
                <span>Open Daily: 9:00 AM – 9:00 PM</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPin size={17} color="#E2C175" />
                <span>Pipeline Colony, Suchitra, Hyderabad</span>
              </div>
            </div>
            <Link to="/book" className="btn btn-gold" style={{ width: '100%' }}>
              Book Appointment Online
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
