import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Calendar, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';
import { BrandCrest } from './BrandCrest';

export const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedServices, isOwnerLoggedIn } = useSalon();

  const closeMenu = () => setMobileOpen(false);

  const whatsappUrl = `https://wa.me/${salonData.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Royal Vision Salon, I would like to inquire about an appointment.'
  )}`;

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" onClick={closeMenu}>
            <BrandCrest size={42} />
            <div className="brand-text-wrap">
              <span className="brand-name">{salonData.brand.name}</span>
              <span className="brand-tagline">Suchitra · Family Saloon</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Services
            </NavLink>
            <NavLink to="/location" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Location
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
            <NavLink
              to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldCheck size={14} />
                {isOwnerLoggedIn ? 'Dashboard' : 'Owner'}
              </span>
            </NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/book" className="cart-pill">
              <Calendar size={16} />
              <span>Book Now</span>
              {selectedServices.length > 0 && (
                <span className="cart-count">{selectedServices.length}</span>
              )}
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/services" className="nav-link" onClick={closeMenu}>
            Services
          </NavLink>
          <NavLink to="/location" className="nav-link" onClick={closeMenu}>
            Location &amp; Hours
          </NavLink>
          <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
            Contact
          </NavLink>
          <NavLink to="/book" className="nav-link" onClick={closeMenu}>
            Book Appointment ({selectedServices.length} selected)
          </NavLink>
          <NavLink
            to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
            className="nav-link"
            onClick={closeMenu}
          >
            {isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Login'}
          </NavLink>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <BrandCrest size={40} />
                <div>
                  <strong style={{ color: '#FAF6F0', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                    {salonData.brand.name}
                  </strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gold)' }}>
                    {salonData.brand.tagline}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', margin: '0 0 12px', maxWidth: 320 }}>
                4.9 ★ rated family beauty parlour &amp; bridal studio in Pipeline Colony, Suchitra, Hyderabad.
              </p>
              <a
                href={salonData.contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--gold-bright)', fontSize: '0.88rem', fontWeight: 600 }}
              >
                View on Google Maps →
              </a>
            </div>

            <div>
              <h4 className="footer-heading">Explore</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
                <Link to="/">Home</Link>
                <Link to="/services">Services Menu</Link>
                <Link to="/book">Book Appointment</Link>
                <Link to="/location">Location &amp; Hours</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/owner/login">Owner Portal (Demo)</Link>
              </div>
            </div>

            <div>
              <h4 className="footer-heading">Visit &amp; Call</h4>
              <p style={{ fontSize: '0.88rem', margin: '0 0 10px' }}>{salonData.contact.address}</p>
              <p style={{ fontSize: '0.9rem', margin: '0 0 8px' }}>
                <a href={salonData.contact.phoneHref} style={{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                  {salonData.contact.phoneDisplay}
                </a>
              </p>
              <p style={{ fontSize: '0.82rem', margin: 0 }}>Plus Code: {salonData.contact.plusCode}</p>
            </div>

            <div>
              <h4 className="footer-heading">Opening Hours</h4>
              <p style={{ fontSize: '0.9rem', margin: '0 0 8px', color: '#FAF6F0' }}>
                Open All 7 Days
              </p>
              <p style={{ fontSize: '0.92rem', margin: '0 0 14px', color: 'var(--gold-bright)', fontWeight: 600 }}>
                9:00 AM – 9:00 PM
              </p>
              <p style={{ fontSize: '0.8rem', margin: 0 }}>
                Instagram: {salonData.contact.socials.instagramHandle}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 12,
              paddingTop: 22,
              fontSize: '0.8rem',
            }}
          >
            <span>© {new Date().getFullYear()} Royal Vision Salon · Demo Website</span>
            <span>Online booking &amp; payment checkout are demonstration features only.</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Call buttons */}
      <div className="floating-contact" aria-label="Quick contact actions">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="fab-btn fab-whatsapp"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle size={23} />
        </a>
        <a
          href={salonData.contact.phoneHref}
          className="fab-btn fab-call"
          aria-label="Call Royal Vision Salon"
          title={`Call ${salonData.contact.phoneDisplay}`}
        >
          <Phone size={21} />
        </a>
      </div>

      {/* Sticky mobile Book Now bar */}
      <div className="mobile-sticky-book">
        <div>
          <div style={{ fontSize: '0.78rem', color: 'var(--gold)' }}>Royal Vision Salon · 4.9 ★</div>
          <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>
            {selectedServices.length > 0
              ? `${selectedServices.length} service${selectedServices.length > 1 ? 's' : ''} selected`
              : 'Open Daily 9 AM – 9 PM'}
          </div>
        </div>
        <Link to="/book" className="btn btn-gold" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
          Book Now
        </Link>
      </div>
    </div>
  );
};
