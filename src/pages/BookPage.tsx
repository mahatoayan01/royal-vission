import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Calendar, CheckCircle2, CreditCard, Plus, Trash2 } from 'lucide-react';
import { salonData } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

export const BookPage: React.FC = () => {
  const { selectedServices, addService, removeService, clearServices, addBooking } = useSalon();
  const todayStr = new Date().toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState(salonData.timeSlots[1]);
  const [stylist, setStylist] = useState('Any Available Professional');
  const [serviceMode, setServiceMode] = useState<'In-Salon' | 'Home Service (Bridal/Event)'>('In-Salon');
  const [paymentMethod, setPaymentMethod] = useState<'Demo UPI / Google Pay' | 'Demo Card' | 'Pay at Salon'>(
    'Pay at Salon'
  );
  const [notes, setNotes] = useState('');
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  const totalAmount = selectedServices.reduce((sum, srv) => sum + srv.priceValue, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) return;

    const record = addBooking({
      customerName,
      phone,
      email,
      services: selectedServices.map((s) => s.name),
      stylist,
      date,
      timeSlot,
      serviceMode,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'Pay at Salon' ? 'Pay at Salon' : 'Demo Paid',
      status: 'Pending',
      notes,
    });

    setConfirmedBookingId(record.id);
    clearServices();
  };

  return (
    <>
      <section className="band-dark" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <span className="eyebrow">Appointment &amp; Demo Checkout</span>
          <h1 className="section-title" style={{ color: '#FAF6F0' }}>
            Book Your Appointment
          </h1>
          <p className="section-subtitle" style={{ color: 'var(--text-light-muted)' }}>
            Select your services, date, time slot, and preferred specialist. Online payment below is a DEMO simulation only.
          </p>
        </div>
      </section>

      <section className="band-ivory section-pad" style={{ paddingTop: 48 }}>
        <div className="container">
          {confirmedBookingId ? (
            <div className="panel-card" style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', padding: 40 }}>
              <CheckCircle2 size={48} color="#16a34a" style={{ margin: '0 auto 14px' }} />
              <h2 className="font-serif" style={{ fontSize: '2.2rem', margin: '0 0 10px' }}>
                Demo Booking Confirmed!
              </h2>
              <p style={{ color: 'var(--text-dark-muted)', marginBottom: 18 }}>
                Reference ID: <strong>{confirmedBookingId}</strong> · Scheduled for <strong>{date}</strong> at{' '}
                <strong>{timeSlot}</strong> with <strong>{stylist}</strong>.
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--bg-crimson)', marginBottom: 24 }}>
                Note: This is a static demo booking. You can view and manage this booking inside the Owner Dashboard, or call{' '}
                {salonData.contact.phoneDisplay} to confirm with the salon directly.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/owner/login" className="btn btn-crimson">
                  View in Owner Dashboard (Demo)
                </Link>
                <button type="button" className="btn btn-outline-dark" onClick={() => setConfirmedBookingId(null)}>
                  Book Another Appointment
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, alignItems: 'start' }}>
              <form onSubmit={handleSubmit} className="panel-card">
                <h2 className="font-serif" style={{ fontSize: '1.85rem', margin: '0 0 18px' }}>
                  Guest &amp; Slot Details
                </h2>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-name">Full Name *</label>
                    <input
                      id="bk-name"
                      required
                      className="form-input"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-phone">Phone / WhatsApp *</label>
                    <input
                      id="bk-phone"
                      required
                      className="form-input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-email">Email (Optional)</label>
                    <input
                      id="bk-email"
                      type="email"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-mode">Service Location</label>
                    <select
                      id="bk-mode"
                      className="form-select"
                      value={serviceMode}
                      onChange={(e) => setServiceMode(e.target.value as 'In-Salon' | 'Home Service (Bridal/Event)')}
                    >
                      <option value="In-Salon">In-Salon (Pipeline Colony, Suchitra)</option>
                      <option value="Home Service (Bridal/Event)">Home Service (Bridal / Wedding Event)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-date">Preferred Date *</label>
                    <input
                      id="bk-date"
                      type="date"
                      required
                      min={todayStr}
                      className="form-input"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="bk-stylist">Preferred Specialist</label>
                    <select
                      id="bk-stylist"
                      className="form-select"
                      value={stylist}
                      onChange={(e) => setStylist(e.target.value)}
                    >
                      <option value="Any Available Professional">Any Available Professional</option>
                      {salonData.team.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name} — {m.specialty.split('·')[0].trim()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group full">
                    <span className="form-label">Select Time Slot (Open 9 AM – 9 PM)</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                      {salonData.timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`filter-chip ${timeSlot === slot ? 'active' : ''}`}
                          style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group full">
                    <label className="form-label" htmlFor="bk-notes">Special Requests / Skin Notes</label>
                    <textarea
                      id="bk-notes"
                      rows={2}
                      className="form-textarea"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="E.g. U-cut trim, sensitive skin facial, or bridal gajra preference..."
                    />
                  </div>

                  <div
                    className="form-group full"
                    style={{
                      padding: 16,
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-ivory-soft)',
                      border: '1px dashed var(--bg-crimson)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--bg-crimson)', marginBottom: 8 }}>
                      <CreditCard size={18} />
                      DEMO Payment Option (No Real Money Charged)
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-dark-muted)', margin: '0 0 12px' }}>
                      Online payment here is a <strong>DEMO ONLY</strong> for previewing checkout &amp; the Owner Dashboard. At the salon, Google Pay, NFC, and cards are accepted.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                      {(['Pay at Salon', 'Demo UPI / Google Pay', 'Demo Card'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          className={`filter-chip ${paymentMethod === method ? 'active' : ''}`}
                          onClick={() => setPaymentMethod(method)}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group full">
                    <button
                      type="submit"
                      className="btn btn-crimson"
                      disabled={selectedServices.length === 0}
                      style={{ opacity: selectedServices.length === 0 ? 0.55 : 1 }}
                    >
                      <Calendar size={17} />
                      {selectedServices.length === 0
                        ? 'Select at least 1 service on the right'
                        : `Confirm Demo Booking (Est. ₹${totalAmount.toLocaleString('en-IN')})`}
                    </button>
                  </div>
                </div>
              </form>

              <aside className="panel-card">
                <h2 className="font-serif" style={{ fontSize: '1.7rem', margin: '0 0 12px' }}>
                  Selected Services ({selectedServices.length})
                </h2>

                {selectedServices.length === 0 ? (
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 'var(--radius-sm)',
                      background: '#fff7ed',
                      border: '1px solid #fed7aa',
                      color: '#9a3412',
                      fontSize: '0.88rem',
                      marginBottom: 18,
                      display: 'flex',
                      gap: 10,
                    }}
                  >
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>No services selected yet. Quick-add below or browse the full Services page.</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                    {selectedServices.map((srv) => (
                      <div
                        key={srv.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-ivory-soft)',
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: '0.9rem', display: 'block' }}>{srv.name}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--bg-crimson)', fontWeight: 600 }}>
                            {srv.priceLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${srv.name}`}
                          onClick={() => removeService(srv.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#991b1b',
                            cursor: 'pointer',
                            padding: 4,
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingTop: 12,
                        borderTop: '1px solid rgba(30,24,26,0.12)',
                        fontWeight: 700,
                      }}
                    >
                      <span>Estimated Total (Editable)</span>
                      <span style={{ color: 'var(--bg-crimson)' }}>₹{totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                )}

                <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '18px 0 10px' }}>
                  Quick-Add Popular Services
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {salonData.services
                    .filter((s) => !selectedServices.some((sel) => sel.id === s.id))
                    .slice(0, 5)
                    .map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => addService(srv)}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '9px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--crimson-border)',
                          background: '#ffffff',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontSize: '0.85rem',
                        }}
                      >
                        <span>{srv.name}</span>
                        <Plus size={15} color="#6E1423" />
                      </button>
                    ))}
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
