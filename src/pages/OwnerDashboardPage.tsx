import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { CalendarCheck, IndianRupee, LogOut, Users } from 'lucide-react';
import { BookingStatus } from '../data/salonData';
import { useSalon } from '../context/SalonContext';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

export const OwnerDashboardPage: React.FC = () => {
  const { isOwnerLoggedIn, logoutOwner, bookings, updateBookingStatus } = useSalon();
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');

  if (!isOwnerLoggedIn) {
    return <Navigate to="/owner/login" replace />;
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysAppointments = bookings.filter((b) => b.date === todayStr).length;
  const activeBookings = bookings.filter((b) => b.status !== 'Cancelled');
  const totalRevenue = activeBookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const demoPaidRevenue = activeBookings
    .filter((b) => b.paymentStatus === 'Demo Paid')
    .reduce((sum, b) => sum + b.totalAmount, 0);
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;

  const visibleBookings =
    statusFilter === 'All' ? bookings : bookings.filter((b) => b.status === statusFilter);

  return (
    <>
      <section className="band-dark" style={{ padding: '44px 0 38px' }}>
        <div
          className="container"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}
        >
          <div>
            <span className="eyebrow">Owner Dashboard (Demo Data)</span>
            <h1 className="section-title" style={{ color: '#FAF6F0', marginBottom: 4 }}>
              Bookings &amp; Revenue Overview
            </h1>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-light-muted)' }}>
              Update appointment statuses live. Online payments shown are demo records only.
            </p>
          </div>
          <button type="button" className="btn btn-outline-gold" onClick={logoutOwner}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </section>

      <section className="band-ivory section-pad" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dark-muted)', fontSize: '0.84rem' }}>
                <span>Today’s Appointments</span>
                <CalendarCheck size={18} color="#6E1423" />
              </div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 700, marginTop: 6 }}>
                {todaysAppointments}
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>Date: {todayStr}</span>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dark-muted)', fontSize: '0.84rem' }}>
                <span>Total Bookings</span>
                <Users size={18} color="#6E1423" />
              </div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 700, marginTop: 6 }}>
                {bookings.length}
              </div>
              <span style={{ fontSize: '0.78rem', color: '#92400e', fontWeight: 600 }}>
                {pendingCount} Pending confirmation
              </span>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dark-muted)', fontSize: '0.84rem' }}>
                <span>Estimated Revenue</span>
                <IndianRupee size={18} color="#6E1423" />
              </div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 700, marginTop: 6 }}>
                ₹{totalRevenue.toLocaleString('en-IN')}
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>Excludes cancelled</span>
            </div>

            <div className="stat-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dark-muted)', fontSize: '0.84rem' }}>
                <span>Demo Online Paid</span>
                <IndianRupee size={18} color="#16a34a" />
              </div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 700, marginTop: 6, color: '#166534' }}>
                ₹{demoPaidRevenue.toLocaleString('en-IN')}
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>Demo checkout records</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <h2 className="font-serif" style={{ fontSize: '1.7rem', margin: 0 }}>
              Online Bookings &amp; Payment History
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {(['All', ...STATUS_OPTIONS] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-chip ${statusFilter === status ? 'active' : ''}`}
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Services</th>
                  <th>Stylist &amp; Mode</th>
                  <th>Date &amp; Slot</th>
                  <th>Payment (Demo)</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleBookings.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <strong>{b.id}</strong>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{b.customerName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)' }}>{b.phone}</div>
                    </td>
                    <td style={{ maxWidth: 230 }}>
                      {b.services.join(', ')}
                    </td>
                    <td>
                      <div>{b.stylist}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--bg-crimson)' }}>{b.serviceMode}</div>
                    </td>
                    <td>
                      <div>{b.date}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-dark-muted)' }}>{b.timeSlot}</div>
                    </td>
                    <td>
                      <strong>₹{b.totalAmount.toLocaleString('en-IN')}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>
                        {b.paymentMethod} ({b.paymentStatus})
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${b.status}`}>{b.status}</span>
                    </td>
                    <td>
                      <select
                        aria-label={`Change status for ${b.id}`}
                        className="form-select"
                        style={{ padding: '6px 10px', fontSize: '0.82rem' }}
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};
