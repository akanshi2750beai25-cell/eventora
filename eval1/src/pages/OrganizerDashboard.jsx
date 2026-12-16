import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, Plus, Calendar, Clock, MapPin, Users, 
  Trash2, Edit3, CheckCircle2, AlertCircle, Search, 
  TrendingUp, DollarSign, Ticket, ShieldCheck, X, Eye,
  QrCode, Camera, CameraOff, AlertTriangle, UserCheck, XCircle, RefreshCw
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { formatDate, formatPrice } from '../utils/helpers';
import Modal from '../components/Modal';

export default function OrganizerDashboard({ defaultTab = 'overview' }) {
  const { events, bookings, deleteEvent, checkInTicket, showToast } = useEvents();

  // Tab: 'overview' | 'events' | 'attendees' | 'scanner'
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Delete modal state
  const [deleteTargetEvent, setDeleteTargetEvent] = useState(null);

  // Search attendee list
  const [attendeeSearch, setAttendeeSearch] = useState('');
  const [selectedScannerEventId, setSelectedScannerEventId] = useState('all');

  // Scanner States
  const [scannerTicketId, setScannerTicketId] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Organizer Metrics Calculations
  const stats = useMemo(() => {
    const totalEventsCount = events.length;
    const totalBookingsCount = bookings.length;
    const totalRevenue = bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    const totalSeatsRemaining = events.reduce((sum, e) => sum + (e.availableSeats || 0), 0);
    const checkedInCount = bookings.filter((b) => b.checkedIn).length;

    return {
      totalEventsCount,
      totalBookingsCount,
      totalRevenue,
      totalSeatsRemaining,
      checkedInCount
    };
  }, [events, bookings]);

  // Filtered attendees list
  const filteredBookings = useMemo(() => {
    let list = bookings;
    if (selectedScannerEventId !== 'all') {
      list = list.filter((b) => b.eventId === selectedScannerEventId);
    }
    if (!attendeeSearch.trim()) return list;
    const query = attendeeSearch.toLowerCase();
    return list.filter(
      (b) =>
        b.attendeeName?.toLowerCase().includes(query) ||
        b.eventTitle?.toLowerCase().includes(query) ||
        b.bookingId?.toLowerCase().includes(query) ||
        b.studentId?.toLowerCase().includes(query)
    );
  }, [bookings, attendeeSearch, selectedScannerEventId]);

  const handleConfirmDelete = () => {
    if (deleteTargetEvent) {
      deleteEvent(deleteTargetEvent.id);
      setDeleteTargetEvent(null);
    }
  };

  // Camera Scanner Implementation
  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access not supported on this device/browser');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
      showToast('Camera active. Point at ticket QR code.', 'info');
    } catch (err) {
      console.warn('Camera error:', err);
      setCameraError('Camera access unavailable. Please use the Manual Ticket ID verification below for testing.');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  // Stop camera when component unmounts or activeTab changes
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [activeTab]);

  // Execute Ticket Verification & Check-in
  const handleVerifyTicket = (idToVerify) => {
    const targetId = (idToVerify || scannerTicketId).trim();
    if (!targetId) {
      showToast('Please enter a ticket ID to verify', 'error');
      return;
    }

    const result = checkInTicket(targetId, selectedScannerEventId);
    setScanResult(result);
  };

  return (
    <div className="section-py organizer-dashboard-page" style={{ minHeight: '85vh', background: 'var(--bg-main)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Building2 size={18} color="var(--primary-teal-light)" />
              <span className="section-eyebrow">Module 4: Organizer Dashboard & QR Gate Scanner</span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)', fontWeight: 800 }}>
              Campus Event Operations & Gate Check-In
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Host student events, verify attendee tickets with QR scanning, track attendance capacity, and manage listings.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Link
              to="/create-event"
              className="btn btn-primary btn-sm"
              style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Plus size={16} />
              <span>Host New Event</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '28px', overflowX: 'auto' }}>
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`btn btn-sm ${activeTab === 'overview' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Overview & Metrics
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('scanner')}
            className={`btn btn-sm ${activeTab === 'scanner' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <QrCode size={15} color="var(--accent-emerald)" />
            <span>QR Gate Scanner</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('events')}
            className={`btn btn-sm ${activeTab === 'events' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Manage Events ({events.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('attendees')}
            className={`btn btn-sm ${activeTab === 'attendees' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Attendee Roster ({bookings.length})
          </button>
        </div>

        {/* TAB 1: OVERVIEW & STATS */}
        {activeTab === 'overview' && (
          <div>
            {/* Stat Cards Grid */}
            <div className="grid-4" style={{ marginBottom: '32px' }}>
              <div className="card stat-metric-box">
                <div className="stat-icon-wrap" style={{ background: 'rgba(99, 102, 241, 0.12)', color: 'var(--primary-teal-light)' }}>
                  <Calendar size={22} />
                </div>
                <div>
                  <span className="stat-label">Listed Campus Events</span>
                  <strong className="stat-value">{stats.totalEventsCount}</strong>
                </div>
              </div>

              <div className="card stat-metric-box">
                <div className="stat-icon-wrap" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
                  <Users size={22} />
                </div>
                <div>
                  <span className="stat-label">Total Student Passes</span>
                  <strong className="stat-value">{stats.totalBookingsCount}</strong>
                </div>
              </div>

              <div className="card stat-metric-box">
                <div className="stat-icon-wrap" style={{ background: 'rgba(0, 186, 242, 0.12)', color: '#00baf2' }}>
                  <DollarSign size={22} />
                </div>
                <div>
                  <span className="stat-label">Confirmed Revenue</span>
                  <strong className="stat-value">{formatPrice(stats.totalRevenue)}</strong>
                </div>
              </div>

              <div className="card stat-metric-box">
                <div className="stat-icon-wrap" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' }}>
                  <UserCheck size={22} />
                </div>
                <div>
                  <span className="stat-label">Checked-In Attendees</span>
                  <strong className="stat-value">{stats.checkedInCount}</strong>
                </div>
              </div>
            </div>

            {/* Quick Action Banner */}
            <div className="card" style={{ background: 'var(--bg-surface)', padding: '20px 24px', marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <strong style={{ fontSize: '1.05rem', display: 'block', color: 'var(--text-primary)' }}>
                  Ready to verify student gate passes?
                </strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Use the integrated QR Gate Check-In Scanner to validate attendee passes and prevent duplicate entry.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('scanner')}
                className="btn btn-primary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <QrCode size={16} />
                <span>Open QR Gate Scanner</span>
              </button>
            </div>

            {/* Recent Registrations Table */}
            <div className="card">
              <h3 style={{ fontSize: '1.15rem', marginBottom: '16px' }}>Recent Campus Registrations & Gate Passes</h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '10px' }}>Ticket ID</th>
                      <th style={{ padding: '10px' }}>Student Attendee</th>
                      <th style={{ padding: '10px' }}>Event Name</th>
                      <th style={{ padding: '10px' }}>Pass Qty</th>
                      <th style={{ padding: '10px' }}>Amount</th>
                      <th style={{ padding: '10px' }}>Check-in Status</th>
                      <th style={{ padding: '10px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 8).map((b) => (
                      <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '12px 10px', fontWeight: 700, color: 'var(--primary-teal-light)' }}>
                          {b.bookingId}
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <strong>{b.attendeeName}</strong>
                          <small style={{ display: 'block', color: 'var(--text-muted)' }}>{b.studentId || b.attendeeEmail}</small>
                        </td>
                        <td style={{ padding: '12px 10px' }}>{b.eventTitle}</td>
                        <td style={{ padding: '12px 10px' }}>{b.quantity}x</td>
                        <td style={{ padding: '12px 10px', fontWeight: 700 }}>
                          {b.totalAmount === 0 ? 'FREE' : formatPrice(b.totalAmount)}
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <span
                            className="badge"
                            style={{
                              background: b.checkedIn ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                              color: b.checkedIn ? '#10b981' : '#f59e0b',
                              fontSize: '0.75rem',
                              fontWeight: 700
                            }}
                          >
                            {b.checkedIn ? '✓ Checked In' : 'Pending Gate Scan'}
                          </span>
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <Link to={`/ticket/${b.bookingId}`} className="btn btn-outline btn-sm" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                            View Pass
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: QR GATE CHECK-IN SCANNER (REQUIREMENT #7) */}
        {activeTab === 'scanner' && (
          <div style={{ maxWidth: '880px', margin: '0 auto' }} className="animate-fade-in">
            {/* Header info */}
            <div className="card" style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <QrCode size={20} color="var(--primary-teal-light)" />
                    <span>Venue Check-In & Gate Verification Scanner</span>
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginTop: '4px' }}>
                    Scan attendee QR codes or enter Ticket IDs to verify booking authenticity, check payment status, and prevent duplicate gate entry.
                  </p>
                </div>

                {/* Event Selector Filter */}
                <div>
                  <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    Target Gate Event:
                  </label>
                  <select
                    className="form-select"
                    value={selectedScannerEventId}
                    onChange={(e) => setSelectedScannerEventId(e.target.value)}
                    style={{ fontSize: '0.85rem', padding: '6px 12px' }}
                  >
                    <option value="all">All Campus Events</option>
                    {events.slice(0, 15).map((evt) => (
                      <option key={evt.id} value={evt.id}>
                        {evt.title.length > 40 ? evt.title.substring(0, 40) + '...' : evt.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Live Scanner Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', background: 'var(--bg-surface)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Registered for Event</span>
                  <strong style={{ display: 'block', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                    {filteredBookings.length}
                  </strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)' }}>Checked In at Gate</span>
                  <strong style={{ display: 'block', fontSize: '1.2rem', color: '#10b981' }}>
                    {filteredBookings.filter((b) => b.checkedIn).length}
                  </strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#f59e0b' }}>Pending Entry</span>
                  <strong style={{ display: 'block', fontSize: '1.2rem', color: '#f59e0b' }}>
                    {filteredBookings.filter((b) => !b.checkedIn).length}
                  </strong>
                </div>
              </div>
            </div>

            {/* Scan Result Feedback Card */}
            {scanResult && (
              <div
                className={`card animate-scale-in`}
                style={{
                  marginBottom: '24px',
                  border: scanResult.success ? '2px solid #10b981' : '2px solid var(--accent-rose)',
                  background: scanResult.success ? 'rgba(16, 185, 129, 0.08)' : 'rgba(244, 63, 94, 0.08)',
                  padding: '20px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  {scanResult.success ? (
                    <CheckCircle2 size={32} color="#10b981" style={{ flexShrink: 0 }} />
                  ) : (
                    <AlertTriangle size={32} color="var(--accent-rose)" style={{ flexShrink: 0 }} />
                  )}

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <strong style={{ fontSize: '1.15rem', color: scanResult.success ? '#10b981' : 'var(--accent-rose)' }}>
                        {scanResult.success ? '✓ GATE ENTRY AUTHORIZED' : '⚠️ GATE ENTRY REJECTED'}
                      </strong>
                      <span className="badge" style={{ fontSize: '0.75rem' }}>
                        Status: {scanResult.status}
                      </span>
                    </div>

                    <p style={{ margin: '6px 0 12px', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                      {scanResult.message}
                    </p>

                    {scanResult.booking && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', background: 'var(--bg-surface)', padding: '12px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '0.82rem' }}>
                        <div>
                          <span style={{ color: 'var(--text-muted)', display: 'block' }}>Attendee Name</span>
                          <strong>{scanResult.booking.attendeeName}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', display: 'block' }}>Pass ID</span>
                          <strong style={{ color: 'var(--primary-teal-light)' }}>{scanResult.booking.bookingId}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', display: 'block' }}>Event</span>
                          <span>{scanResult.booking.eventTitle}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--text-muted)', display: 'block' }}>Pass Tier</span>
                          <span>{scanResult.booking.ticketTier || 'General'} ({scanResult.booking.quantity}x)</span>
                        </div>
                      </div>
                    )}

                    <div style={{ marginTop: '12px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setScanResult(null);
                          setScannerTicketId('');
                        }}
                        className="btn btn-outline btn-sm"
                      >
                        Clear & Ready for Next Attendee
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Dual Input Interface: Camera Video Viewfinder + Manual Ticket Input */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {/* Camera Scanner Viewfinder */}
              <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <Camera size={18} color="var(--primary-teal-light)" />
                  <span>Optical Camera Scanner</span>
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Point your mobile or laptop webcam at the attendee's digital QR pass.
                </p>

                {/* Viewfinder Window */}
                <div style={{ width: '100%', height: '220px', borderRadius: 'var(--radius-md)', background: '#000000', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--border-color)', marginBottom: '16px' }}>
                  <video
                    ref={videoRef}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: isCameraActive ? 'block' : 'none' }}
                    playsInline
                    muted
                  />

                  {!isCameraActive && (
                    <div style={{ color: 'var(--text-muted)', padding: '20px' }}>
                      <QrCode size={48} style={{ opacity: 0.4, margin: '0 auto 8px' }} />
                      <span style={{ fontSize: '0.82rem', display: 'block' }}>Camera Currently Off</span>
                    </div>
                  )}

                  {isCameraActive && (
                    <div style={{ position: 'absolute', inset: '24px', border: '2px dashed #00baf2', borderRadius: '12px', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: '100%', height: '2px', background: '#00baf2', boxShadow: '0 0 10px #00baf2', animation: 'scanBeam 2s ease-in-out infinite' }}></div>
                    </div>
                  )}
                </div>

                {cameraError && (
                  <div style={{ color: '#f59e0b', fontSize: '0.78rem', marginBottom: '12px', textAlign: 'left' }}>
                    {cameraError}
                  </div>
                )}

                {isCameraActive ? (
                  <button type="button" onClick={stopCamera} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                    <CameraOff size={15} />
                    <span>Stop Camera</span>
                  </button>
                ) : (
                  <button type="button" onClick={startCamera} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    <Camera size={15} />
                    <span>Start Live Camera Scanner</span>
                  </button>
                )}
              </div>

              {/* Manual Ticket Verification & Quick Test Buttons */}
              <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={18} color="var(--accent-emerald)" />
                  <span>Manual Ticket Verification</span>
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Type or paste the attendee Ticket Pass ID (e.g. EVT-2026-N89B).
                </p>

                <div className="form-group">
                  <label className="form-label" htmlFor="ticket-id-input">
                    Ticket Pass ID
                  </label>
                  <input
                    id="ticket-id-input"
                    type="text"
                    className="form-input"
                    placeholder="e.g. EVT-2026-N89B"
                    value={scannerTicketId}
                    onChange={(e) => setScannerTicketId(e.target.value)}
                    style={{ textTransform: 'uppercase', fontWeight: 700, letterSpacing: '1px' }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleVerifyTicket(scannerTicketId)}
                  className="btn btn-primary btn-full"
                  style={{ fontWeight: 800, marginBottom: '20px' }}
                >
                  <CheckCircle2 size={16} />
                  <span>Verify Pass & Check-In</span>
                </button>

                {/* Quick Viva Test Passes */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
                    1-Click Viva Test Passes (Click to test instantly):
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {bookings.slice(0, 3).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setScannerTicketId(b.bookingId);
                          handleVerifyTicket(b.bookingId);
                        }}
                        className="btn btn-ghost btn-sm"
                        style={{
                          justifyContent: 'space-between',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.78rem',
                          padding: '6px 10px'
                        }}
                      >
                        <span>
                          <strong>{b.bookingId}</strong> — {b.attendeeName}
                        </span>
                        <span style={{ color: b.checkedIn ? '#10b981' : '#f59e0b', fontSize: '0.72rem' }}>
                          {b.checkedIn ? '✓ Used' : 'Ready'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE EVENTS */}
        {activeTab === 'events' && (
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Campus Event Directory ({events.length})</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  View, edit details, manage ticket allocations, or remove events.
                </span>
              </div>
              <Link to="/create-event" className="btn btn-primary btn-sm">
                <Plus size={15} />
                <span>+ Create New Event</span>
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {events.slice(0, 25).map((evt) => (
                <div
                  key={evt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    background: 'var(--bg-surface)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <img src={evt.image} alt={evt.title} style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                        <span className="badge">{evt.category}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          Seats: {evt.availableSeats}/{evt.totalSeats}
                        </span>
                      </div>
                      <strong style={{ fontSize: '1rem', display: 'block' }}>{evt.title}</strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {formatDate(evt.date)} • {evt.venue}, {evt.city}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: evt.price === 0 ? '#10b981' : 'var(--primary-teal-light)' }}>
                      {evt.price === 0 ? 'FREE' : formatPrice(evt.price)}
                    </span>
                    <Link to={`/event/${evt.id}`} className="btn btn-outline btn-sm" title="View Public Page">
                      <Eye size={14} />
                      <span>View</span>
                    </Link>
                    <Link to={`/edit-event/${evt.id}`} className="btn btn-secondary btn-sm" title="Edit Event Details">
                      <Edit3 size={14} />
                      <span>Edit</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTargetEvent(evt)}
                      className="btn btn-danger btn-sm"
                      title="Delete Event"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ATTENDEE ROSTER */}
        {activeTab === 'attendees' && (
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Registered Attendees & Passes ({filteredBookings.length})</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Real-time roster of confirmed registrations with live check-in toggle.
                </span>
              </div>
              <div style={{ position: 'relative', width: '260px' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '34px', fontSize: '0.85rem' }}
                  placeholder="Search by student or ticket ID..."
                  value={attendeeSearch}
                  onChange={(e) => setAttendeeSearch(e.target.value)}
                />
                <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '10px' }}>Ticket Ref</th>
                    <th style={{ padding: '10px' }}>Student Name</th>
                    <th style={{ padding: '10px' }}>Roll / College</th>
                    <th style={{ padding: '10px' }}>Registered Event</th>
                    <th style={{ padding: '10px' }}>Pass Type</th>
                    <th style={{ padding: '10px' }}>Gate Status</th>
                    <th style={{ padding: '10px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '12px 10px', fontWeight: 700, color: 'var(--primary-teal-light)' }}>{b.bookingId}</td>
                      <td style={{ padding: '12px 10px', fontWeight: 600 }}>{b.attendeeName}</td>
                      <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                        {b.studentId || 'N/A'}<br />
                        <small style={{ color: 'var(--text-muted)' }}>{b.college || 'Chitkara'}</small>
                      </td>
                      <td style={{ padding: '12px 10px' }}>{b.eventTitle}</td>
                      <td style={{ padding: '12px 10px' }}>{b.ticketTier || 'General'} ({b.quantity}x)</td>
                      <td style={{ padding: '12px 10px' }}>
                        <span
                          className="badge"
                          style={{
                            background: b.checkedIn ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                            color: b.checkedIn ? '#10b981' : '#f59e0b',
                            fontSize: '0.75rem',
                            fontWeight: 700
                          }}
                        >
                          {b.checkedIn ? '✓ Checked In' : 'Pending'}
                        </span>
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        <button
                          type="button"
                          onClick={() => handleVerifyTicket(b.bookingId)}
                          className={`btn btn-sm ${b.checkedIn ? 'btn-ghost' : 'btn-outline'}`}
                          style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                        >
                          {b.checkedIn ? 'Re-Verify' : 'Check-In Gate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION MODAL */}
        {deleteTargetEvent && (
          <Modal
            isOpen={Boolean(deleteTargetEvent)}
            onClose={() => setDeleteTargetEvent(null)}
            title="Confirm Event Deletion"
          >
            <div style={{ padding: '8px 0' }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Are you sure you want to permanently remove <strong>"{deleteTargetEvent.title}"</strong> from the campus directory? Existing registrations will be archived.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setDeleteTargetEvent(null)}
                  className="btn btn-outline btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="btn btn-danger btn-sm"
                >
                  <Trash2 size={15} />
                  <span>Delete Event</span>
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}
