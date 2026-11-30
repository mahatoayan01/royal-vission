import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const OwnerLoginPage: React.FC = () => {
  const { isOwnerLoggedIn, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (isOwnerLoggedIn) {
    navigate('/owner/dashboard', { replace: true });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginOwner(email, passcode);
    if (ok) {
      navigate('/owner/dashboard');
    } else {
      setError('Invalid demo owner credentials. Use the demo credentials shown below.');
    }
  };

  const fillDemo = () => {
    setEmail(salonData.ownerDemoAuth.email);
    setPasscode(salonData.ownerDemoAuth.passcode);
    setError('');
  };

  return (
    <section className="band-ivory section-pad">
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="panel-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--bg-crimson)', marginBottom: 8 }}>
            <ShieldCheck size={22} />
            <span className="eyebrow eyebrow-dark">Owner-Only Portal (Demo)</span>
          </div>
          <h1 className="font-serif" style={{ fontSize: '2.2rem', margin: '0 0 8px' }}>
            Owner Sign In
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)', margin: '0 0 22px' }}>
            Sign in to view online bookings, payment history, and update appointment statuses.
          </p>

          <div
            style={{
              padding: 14,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-ivory-soft)',
              border: '1px solid var(--crimson-border)',
              fontSize: '0.84rem',
              marginBottom: 20,
            }}
          >
            <strong>Demo Login Credentials:</strong>
            <div>Email: <code>{salonData.ownerDemoAuth.email}</code></div>
            <div>Passcode: <code>{salonData.ownerDemoAuth.passcode}</code></div>
            <button
              type="button"
              onClick={fillDemo}
              style={{
                marginTop: 8,
                background: 'transparent',
                border: 'none',
                padding: 0,
                color: 'var(--bg-crimson)',
                fontWeight: 700,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Auto-fill Demo Credentials
            </button>
          </div>

          {error && (
            <div
              style={{
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: '#fee2e2',
                color: '#991b1b',
                fontSize: '0.86rem',
                marginBottom: 16,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="owner-email">Owner Email</label>
              <input
                id="owner-email"
                type="email"
                required
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={salonData.ownerDemoAuth.email}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="owner-pass">Passcode</label>
              <input
                id="owner-pass"
                type="password"
                required
                className="form-input"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter demo passcode"
              />
            </div>

            <button type="submit" className="btn btn-crimson" style={{ width: '100%' }}>
              <Lock size={16} /> Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
