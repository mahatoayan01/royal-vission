import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Plus, Search } from 'lucide-react';
import { salonData, ServiceCategory } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const ServicesPage: React.FC = () => {
  const { addService, removeService, isServiceSelected, selectedServices } = useSalon();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = salonData.services.filter((srv) => {
    const matchesCat = selectedCategory === 'All' || srv.category === selectedCategory;
    const matchesQuery =
      srv.name.toLowerCase().includes(query.toLowerCase()) ||
      srv.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <section className="band-dark" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <span className="eyebrow">Services Menu</span>
          <h1 className="section-title" style={{ color: '#FAF6F0' }}>
            Hair, Skin, Pedicure, Bridal &amp; Family Care
          </h1>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Only services offered at Royal Vision Salon are listed below. Prices &amp; durations are editable starting estimates.
          </p>
        </div>
      </section>

      <section className="band-ivory section-pad" style={{ paddingTop: 42 }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 16,
              alignItems: 'center',
            }}
          >
            <div className="filter-bar" style={{ margin: 0 }}>
              <button
                type="button"
                className={`filter-chip ${selectedCategory === 'All' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('All')}
              >
                All Services
              </button>
              {salonData.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: 260 }}>
              <Search
                size={16}
                style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark-muted)' }}
              />
              <input
                type="search"
                className="form-input"
                placeholder="Search facial, U-cut, pedicure..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ paddingLeft: 38, width: '100%' }}
              />
            </div>
          </div>

          {selectedServices.length > 0 && (
            <div
              style={{
                marginTop: 24,
                padding: '16px 22px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-obsidian)',
                color: '#FAF6F0',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                border: '1px solid var(--gold-border)',
              }}
            >
              <div>
                <strong style={{ color: 'var(--gold-bright)' }}>
                  {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} added to your booking
                </strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-light-muted)' }}>
                  {selectedServices.map((s) => s.name).join(' · ')}
                </div>
              </div>
              <Link to="/book" className="btn btn-gold" style={{ padding: '10px 20px' }}>
                Proceed to Booking
                <ArrowRight size={16} />
              </Link>
            </div>
          )}

          <div className="services-grid" style={{ marginTop: 30 }}>
            {filtered.map((srv) => {
              const added = isServiceSelected(srv.id);
              return (
                <article key={srv.id} className="service-card">
                  <div className="service-card-img">
                    <img src={srv.image} alt={srv.alt} loading="lazy" />
                    {srv.sampleImage && <span className="sample-badge">Sample Service Photo</span>}
                  </div>
                  <div className="service-card-body">
                    <div>
                      <span className="eyebrow eyebrow-dark" style={{ fontSize: '0.7rem' }}>
                        {srv.category}
                      </span>
                      <h2 className="font-serif" style={{ fontSize: '1.45rem', margin: '6px 0 8px' }}>
                        {srv.name}
                      </h2>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)', margin: 0 }}>
                        {srv.description}
                      </p>
                    </div>

                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '12px 0',
                          borderTop: '1px solid rgba(30,24,26,0.08)',
                          marginTop: 8,
                          fontSize: '0.88rem',
                        }}
                      >
                        <span style={{ fontWeight: 700, color: 'var(--bg-crimson)' }}>
                          {srv.priceLabel}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-dark-muted)' }}>
                          <Clock size={14} /> {srv.duration}
                        </span>
                      </div>

                      <button
                        type="button"
                        className={`btn ${added ? 'btn-outline-dark' : 'btn-crimson'}`}
                        style={{ width: '100%' }}
                        onClick={() => (added ? removeService(srv.id) : addService(srv))}
                      >
                        {added ? (
                          <>
                            <Check size={16} /> Added to Booking (Click to Remove)
                          </>
                        ) : (
                          <>
                            <Plus size={16} /> Add to Booking
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
