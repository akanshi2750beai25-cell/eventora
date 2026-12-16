import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Calendar, Clock, MapPin, Ticket, ShieldCheck, 
  CheckCircle2, ArrowRight, ArrowLeft, User, Mail, Phone, Hash,
  QrCode, Smartphone, Wallet, Building, AlertCircle, Copy, Lock, Check,
  CreditCard, ExternalLink, Printer, Share2, XCircle, RefreshCw, AlertTriangle
} from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatPrice } from '../utils/helpers';
import DigitalTicket from '../components/DigitalTicket';
import QRCodeDisplay from '../components/QRCodeDisplay';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, bookings, createBooking, showToast } = useEvents();
  const { user } = useAuth();

  const event = events.find((e) => e.id === id) || events[0];

  // 3-Step Checkout Pipeline
  // Step 1: Pass Selection & Attendee Information
  // Step 2: Demo Payment Gateway (Skipped for Free Events)
  // Step 3: Verified Digital Boarding Pass
  const [step, setStep] = useState(1);

  // Ticket Tier & Quantity
  const tiers = event.ticketTiers || [
    { id: 'tier-std', name: 'Student Pass', price: event.price, perks: 'Standard event access with college ID' },
    { id: 'tier-gen', name: 'General Admission', price: event.price + 100, perks: 'Entry pass + event attendee kit' },
    { id: 'tier-vip', name: 'VIP Delegate Pass', price: event.price + 250, perks: 'Reserved front seating + networking kit' }
  ];
  const [selectedTier, setSelectedTier] = useState(tiers[0]);
  const [quantity, setQuantity] = useState(1);

  // Attendee Form Inputs (Controlled)
  const [attendeeName, setAttendeeName] = useState(user?.name || 'Akanshi Gupta');
  const [attendeeEmail, setAttendeeEmail] = useState(user?.email || 'akanshi.cse@eventora.edu');
  const [attendeePhone, setAttendeePhone] = useState('9876543210');
  const [studentId, setStudentId] = useState(user?.rollNo || '2026-CSE-AIML-042');
  const [collegeName, setCollegeName] = useState(user?.college || 'Chitkara University');

  // Payment States
  const [paymentMethod, setPaymentMethod] = useState('paytm_upi'); // 'paytm_upi' | 'card_netbanking' | 'campus_desk'
  const [transactionRef, setTransactionRef] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const [upiCopied, setUpiCopied] = useState(false);
  const [paymentTimerSeconds, setPaymentTimerSeconds] = useState(300);

  // Generated Order & Booking Data
  const [orderId, setOrderId] = useState(`ORD-2026-${Math.floor(100000 + Math.random() * 900000)}`);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Calculations
  const isFreeEvent = (selectedTier.price || 0) === 0;
  const baseTotal = (selectedTier.price || 0) * quantity;
  const platformFee = baseTotal > 0 ? 15 : 0;
  const totalAmount = Math.max(0, baseTotal + platformFee);

  // Check capacity
  const isSoldOut = (event.availableSeats !== undefined && event.availableSeats <= 0);
  const maxAllowedQuantity = Math.max(1, Math.min(10, event.availableSeats || 50));

  // Check duplicate booking for this student
  const existingBookingForEvent = bookings.find(
    (b) =>
      b.eventId === event.id &&
      b.status === 'Confirmed' &&
      ((b.attendeeEmail && attendeeEmail && b.attendeeEmail.toLowerCase() === attendeeEmail.toLowerCase()) ||
       (b.studentId && studentId && b.studentId.toLowerCase() === studentId.toLowerCase()))
  );

  const upiId = 'eventora.fest@paytm';
  const paytmUpiString = `upi://pay?pa=${upiId}&pn=EventoraPasses&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(
    `Order ${orderId} for ${event.title}`
  )}`;

  // 5-Minute Timer for UPI QR validity
  useEffect(() => {
    let timer;
    if (step === 2 && paymentTimerSeconds > 0) {
      timer = setInterval(() => {
        setPaymentTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, paymentTimerSeconds]);

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Step 1: Proceed Handler (Branches into Direct Free Booking vs Payment Gateway)
  const handleProceedFromStep1 = (e) => {
    e.preventDefault();
    if (!attendeeName.trim()) {
      showToast('Please enter attendee full name', 'error');
      return;
    }
    if (!attendeeEmail.trim() || !attendeeEmail.includes('@')) {
      showToast('Please enter a valid student email address', 'error');
      return;
    }
    if (!attendeePhone.trim() || attendeePhone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number', 'error');
      return;
    }

    if (isSoldOut) {
      showToast('Sorry, this event is completely sold out.', 'error');
      return;
    }

    if (quantity > (event.availableSeats || 50)) {
      showToast(`Only ${event.availableSeats} seats remaining. Please adjust quantity.`, 'error');
      return;
    }

    // If total amount is 0 (FREE EVENT), immediately issue confirmed pass without payment!
    if (totalAmount === 0 || isFreeEvent) {
      handleCompleteBookingDirectly({
        paymentMethod: 'Free Student Registration',
        transactionRef: 'FREE-REG-PASS'
      });
      return;
    }

    // For paid events: proceed to Step 2 (Demo Payment Gateway)
    const generatedUtr = `PTM${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    setTransactionRef(generatedUtr);
    setPaymentTimerSeconds(300);
    setPaymentError(null);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Common Booking Completion Helper
  const handleCompleteBookingDirectly = ({ paymentMethod: method, transactionRef: ref }) => {
    const bookingPayload = {
      eventId: event.id,
      eventTitle: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      city: event.city,
      attendeeName: attendeeName.trim(),
      attendeeEmail: attendeeEmail.trim(),
      attendeePhone: attendeePhone.trim(),
      studentId: studentId.trim() || 'STU-2026',
      college: collegeName.trim() || 'Chitkara University',
      ticketTier: selectedTier.name,
      quantity: Number(quantity),
      unitPrice: selectedTier.price,
      totalAmount,
      orderId,
      paymentMethod: method,
      transactionRef: ref,
      status: 'Confirmed',
      checkedIn: false
    };

    const newBooking = createBooking(bookingPayload);
    setConfirmedBooking(newBooking);
    setStep(3);
    showToast('Registration Confirmed! Digital boarding pass issued.', 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 2: Authorize & Complete Payment (SUCCESS SIMULATION)
  const handleSimulatePaymentSuccess = () => {
    setIsVerifyingPayment(true);
    setPaymentError(null);
    showToast('Connecting to Paytm Payment Gateway & verifying funds...', 'info');

    setTimeout(() => {
      setIsVerifyingPayment(false);

      const methodLabel =
        paymentMethod === 'paytm_upi'
          ? 'Paytm UPI'
          : paymentMethod === 'card_netbanking'
          ? `NetBanking (${selectedBank})`
          : 'Campus Registration Desk (Spot Payment)';

      handleCompleteBookingDirectly({
        paymentMethod: methodLabel,
        transactionRef: transactionRef || `PTM${Math.floor(1000000000 + Math.random() * 9000000000)}`
      });
    }, 1300);
  };

  // Step 2: Simulate Payment Failure (FAILURE SIMULATION FOR EVALUATION)
  const handleSimulatePaymentFailure = () => {
    setIsVerifyingPayment(true);
    setPaymentError(null);
    showToast('Attempting transaction via payment gateway...', 'info');

    setTimeout(() => {
      setIsVerifyingPayment(false);
      setPaymentError({
        code: 'PAYTM_ERR_BANK_DECLINE_902',
        message: 'Transaction declined by bank: Insufficient funds or gateway timeout. No funds were debited.',
        time: new Date().toLocaleTimeString()
      });
      showToast('Payment Simulation: Transaction Failed / Declined', 'error');
    }, 1100);
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setUpiCopied(true);
    showToast('Paytm VPA copied to clipboard', 'success');
    setTimeout(() => setUpiCopied(false), 2000);
  };

  return (
    <div className="section-py booking-page-wrapper" style={{ minHeight: '85vh', background: 'var(--bg-main)' }}>
      <div className="container">
        {/* Professional Checkout Breadcrumb Pipeline */}
        <div style={{ maxWidth: '960px', margin: '0 auto 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                background: step === 1 ? 'var(--primary-teal)' : 'var(--bg-surface)',
                color: step === 1 ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                border: '1px solid var(--border-color)'
              }}
            >
              <span>1. Pass & Registration</span>
            </div>

            <div style={{ width: '32px', height: '1px', background: 'var(--border-color)' }}></div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                background: step === 2 ? '#002970' : 'var(--bg-surface)',
                color: step === 2 ? '#00baf2' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                border: step === 2 ? '1px solid #00baf2' : '1px solid var(--border-color)',
                opacity: totalAmount === 0 ? 0.5 : 1
              }}
            >
              <span>2. Demo Payment Gateway {totalAmount === 0 ? '(Free)' : ''}</span>
            </div>

            <div style={{ width: '32px', height: '1px', background: 'var(--border-color)' }}></div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                background: step === 3 ? 'var(--accent-emerald)' : 'var(--bg-surface)',
                color: step === 3 ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                border: '1px solid var(--border-color)'
              }}
            >
              <span>3. Digital QR Ticket</span>
            </div>
          </div>
        </div>

        {/* STEP 1: PASS SELECTION & ATTENDEE REGISTRATION */}
        {step === 1 && (
          <div style={{ maxWidth: '980px', margin: '0 auto' }}>
            {/* Header info */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span className="badge">{event.category}</span>
                {totalAmount === 0 && (
                  <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
                    100% Free Entry
                  </span>
                )}
              </div>
              <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', fontWeight: 800, letterSpacing: '-0.5px' }}>
                {event.title}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
                {formatDate(event.date)} • {event.time} • {event.venue}, {event.city}
              </p>
            </div>

            {/* Duplicate Booking Banner if already booked */}
            {existingBookingForEvent && (
              <div className="card" style={{ background: 'rgba(245, 158, 11, 0.1)', borderColor: 'rgba(245, 158, 11, 0.35)', padding: '16px 20px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <AlertTriangle size={24} color="var(--accent-gold)" />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                      Duplicate Registration Notice
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      You already have an active confirmed pass for this event (Pass ID: <strong>{existingBookingForEvent.bookingId}</strong>).
                    </span>
                  </div>
                </div>
                <Link
                  to={`/ticket/${existingBookingForEvent.bookingId}`}
                  className="btn btn-outline btn-sm"
                  style={{ borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)' }}
                >
                  <Ticket size={15} />
                  <span>View Existing Ticket</span>
                </Link>
              </div>
            )}

            {/* Sold Out Warning Banner */}
            {isSoldOut && (
              <div className="card" style={{ background: 'rgba(244, 63, 94, 0.1)', borderColor: 'rgba(244, 63, 94, 0.35)', padding: '16px 20px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <XCircle size={24} color="var(--accent-rose)" />
                <div>
                  <strong style={{ display: 'block', color: 'var(--accent-rose)', fontSize: '0.95rem' }}>
                    Event Fully Booked / Capacity Reached
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    All seats for this event have been claimed. Registrations are currently closed.
                  </span>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: '32px' }} className="booking-grid-layout">
              {/* Left Column: Pass Tier & Attendee Info */}
              <form onSubmit={handleProceedFromStep1}>
                {/* 1. Ticket Tier Picker */}
                <div className="card" style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Ticket size={18} color="var(--primary-teal-light)" />
                    <span>Select Pass Type</span>
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {tiers.map((tier) => {
                      const isSelected = selectedTier.id === tier.id;
                      return (
                        <div
                          key={tier.id}
                          onClick={() => setSelectedTier(tier)}
                          style={{
                            padding: '14px 18px',
                            borderRadius: 'var(--radius-md)',
                            border: `2px solid ${isSelected ? 'var(--primary-teal-light)' : 'var(--border-color)'}`,
                            background: isSelected ? 'rgba(6, 182, 212, 0.08)' : 'var(--bg-surface)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <div>
                            <strong style={{ fontSize: '0.95rem', color: isSelected ? 'var(--primary-teal-light)' : 'var(--text-primary)', display: 'block' }}>
                              {tier.name}
                            </strong>
                            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{tier.perks}</span>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                              {tier.price === 0 ? 'FREE' : formatPrice(tier.price)}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>/ pass</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Quantity Selector */}
                <div className="card" style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>Number of Passes</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
                      {event.availableSeats || 50} Seats Remaining
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', background: 'var(--bg-input)' }}>
                      <button
                        type="button"
                        disabled={isSoldOut || quantity <= 1}
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        style={{ padding: '8px 16px', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        -
                      </button>
                      <span style={{ padding: '0 14px', fontWeight: 700, fontSize: '0.95rem' }}>{quantity}</span>
                      <button
                        type="button"
                        disabled={isSoldOut || quantity >= maxAllowedQuantity}
                        onClick={() => setQuantity(Math.min(maxAllowedQuantity, quantity + 1))}
                        style={{ padding: '8px 16px', background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 700, cursor: 'pointer' }}
                      >
                        +
                      </button>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      Passes to reserve for this booking (Max {maxAllowedQuantity})
                    </span>
                  </div>
                </div>

                {/* 3. Attendee Details */}
                <div className="card" style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '14px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={18} color="var(--primary-teal-light)" />
                    <span>Primary Attendee Details</span>
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-input"
                        required
                        value={attendeeName}
                        onChange={(e) => setAttendeeName(e.target.value)}
                        placeholder="e.g. Akanshi Gupta"
                      />
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">College Email Address *</label>
                      <input
                        type="email"
                        className="form-input"
                        required
                        value={attendeeEmail}
                        onChange={(e) => setAttendeeEmail(e.target.value)}
                        placeholder="akanshi.cse@eventora.edu"
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Contact Mobile *</label>
                        <input
                          type="tel"
                          className="form-input"
                          required
                          value={attendeePhone}
                          onChange={(e) => setAttendeePhone(e.target.value)}
                          placeholder="9876543210"
                        />
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">College Roll No / ID</label>
                        <input
                          type="text"
                          className="form-input"
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          placeholder="2026-CSE-AIML-042"
                        />
                      </div>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">University / Institution</label>
                      <input
                        type="text"
                        className="form-input"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        placeholder="Chitkara University"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Action: Branches based on Free vs Paid */}
                {totalAmount === 0 ? (
                  <button
                    type="submit"
                    disabled={isSoldOut}
                    className="btn btn-primary btn-full btn-lg"
                    style={{
                      background: 'var(--gradient-emerald)',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontWeight: 800,
                      boxShadow: '0 4px 16px rgba(16, 185, 129, 0.35)'
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Confirm Free Pass (No Payment Needed)</span>
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSoldOut}
                    className="btn btn-primary btn-full btn-lg"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 800 }}
                  >
                    <Lock size={16} />
                    <span>Proceed to Demo Payment Gateway ({formatPrice(totalAmount)})</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </form>

              {/* Right Column: Order Summary */}
              <div>
                {/* Order Summary Card */}
                <div className="card">
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '16px', fontWeight: 700 }}>Order Summary</h3>
                  
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                    <img src={event.image} alt={event.title} style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} />
                    <div>
                      <strong style={{ fontSize: '0.92rem', display: 'block', lineHeight: 1.3 }}>{event.title}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{event.category}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{selectedTier.name} ({quantity}x)</span>
                      <span>{selectedTier.price === 0 ? 'FREE' : formatPrice(baseTotal)}</span>
                    </div>
                    {totalAmount > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Convenience Fee & Taxes</span>
                        <span>{formatPrice(platformFee)}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-color)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '1.05rem', display: 'block' }}>Total Payable</strong>
                      <small style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                        {totalAmount === 0 ? 'No payment required' : 'Inclusive of all taxes'}
                      </small>
                    </div>
                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: totalAmount === 0 ? '#10b981' : 'var(--primary-teal-light)' }}>
                      {totalAmount === 0 ? '₹0 FREE' : formatPrice(totalAmount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DEMO PAYMENT GATEWAY (STRICT VALIDATION) */}
        {step === 2 && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }} className="animate-fade-in">
            {/* Academic Evaluation Mode Banner */}
            <div className="card" style={{ background: 'rgba(0, 41, 112, 0.25)', borderColor: '#00baf2', padding: '16px 20px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <ShieldCheck size={26} color="#00baf2" style={{ flexShrink: 0 }} />
              <div>
                <strong style={{ display: 'block', color: '#ffffff', fontSize: '0.95rem' }}>
                  🎓 Evaluation Demo Payment Gateway (Front-End Engineering-II)
                </strong>
                <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                  Simulated gateway demonstrating full authorization, failure states, and seat mutation. No actual financial debit occurs, and no sensitive card details are collected.
                </span>
              </div>
            </div>

            {/* Payment Failure Error Box (if triggered) */}
            {paymentError && (
              <div className="card animate-shake" style={{ background: 'rgba(244, 63, 94, 0.15)', borderColor: 'var(--accent-rose)', padding: '20px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <XCircle size={24} color="var(--accent-rose)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.05rem', color: 'var(--accent-rose)', fontWeight: 800, margin: '0 0 6px' }}>
                      Payment Authorization Failed / Declined
                    </h3>
                    <p style={{ color: 'var(--text-primary)', fontSize: '0.88rem', margin: '0 0 8px' }}>
                      {paymentError.message}
                    </p>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Error Code: <code>{paymentError.code}</code> • Timestamp: {paymentError.time}
                    </div>
                    <div style={{ marginTop: '14px', display: 'flex', gap: '10px' }}>
                      <button
                        type="button"
                        onClick={handleSimulatePaymentSuccess}
                        className="btn btn-primary btn-sm"
                      >
                        <RefreshCw size={14} />
                        <span>Retry with Success Simulation</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn btn-outline btn-sm"
                      >
                        <span>Change Pass Tier / Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Gateway Container */}
            <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid #00baf2' }}>
              {/* Brand Header */}
              <div
                style={{
                  background: '#002970',
                  padding: '16px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: '#ffffff',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ background: '#ffffff', padding: '3px 8px', borderRadius: '4px' }}>
                    <span style={{ color: '#002970', fontWeight: 900, fontSize: '0.95rem' }}>Pay</span>
                    <span style={{ color: '#00baf2', fontWeight: 900, fontSize: '0.95rem' }}>tm</span>
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.9rem', display: 'block', lineHeight: 1.2 }}>Payment Gateway Simulator</strong>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Order #{orderId}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'block' }}>Amount Payable</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#00baf2' }}>{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Gateway Body */}
              <div style={{ padding: '24px' }}>
                {/* Method Tabs */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paytm_upi')}
                    className={`btn btn-sm ${paymentMethod === 'paytm_upi' ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <QrCode size={15} />
                    <span>Paytm UPI QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card_netbanking')}
                    className={`btn btn-sm ${paymentMethod === 'card_netbanking' ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <CreditCard size={15} />
                    <span>Net Banking & Cards</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('campus_desk')}
                    className={`btn btn-sm ${paymentMethod === 'campus_desk' ? 'btn-primary' : 'btn-ghost'}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Building size={15} />
                    <span>Pay on Campus</span>
                  </button>
                </div>

                {/* View 1: Paytm UPI QR */}
                {paymentMethod === 'paytm_upi' && (
                  <div style={{ textAlign: 'center', maxWidth: '420px', margin: '0 auto 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', fontSize: '0.82rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Scan QR with Paytm / PhonePe / GPay</span>
                      <span style={{ color: '#f59e0b', fontWeight: 700 }}>
                        Expires: {formatTimer(paymentTimerSeconds)}
                      </span>
                    </div>

                    <div style={{ margin: '0 auto 16px' }}>
                      <QRCodeDisplay
                        value={paytmUpiString}
                        size={170}
                        label="Scan to Pay via Paytm / UPI"
                        subtext="Accepted: Paytm, PhonePe, Google Pay, BHIM"
                        type="paytm"
                        amount={totalAmount}
                        showCopy={false}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '14px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>UPI VPA:</span>
                      <code style={{ fontSize: '0.82rem', color: '#00baf2', background: 'var(--bg-surface)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                        {upiId}
                      </code>
                      <button onClick={handleCopyUpi} className="btn btn-ghost btn-sm" style={{ padding: '3px 8px', fontSize: '0.75rem' }}>
                        {upiCopied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                        <span>{upiCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="form-group" style={{ textAlign: 'left', marginTop: '16px' }}>
                      <label className="form-label" style={{ fontSize: '0.8rem' }}>
                        Simulated UPI UTR Reference Number
                      </label>
                      <input
                        type="text"
                        className="form-input"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder="PTM892104829104"
                      />
                    </div>
                  </div>
                )}

                {/* View 2: NetBanking / Card Simulation */}
                {paymentMethod === 'card_netbanking' && (
                  <div style={{ maxWidth: '440px', margin: '0 auto 24px' }}>
                    <div className="form-group">
                      <label className="form-label">Select Student Bank for Net Banking</label>
                      <select
                        className="form-select"
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Punjab National Bank (PNB)">Punjab National Bank (PNB)</option>
                        <option value="Canara Bank">Canara Bank</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Account Holder / Student Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={attendeeName}
                        onChange={(e) => setAttendeeName(e.target.value)}
                      />
                    </div>

                    <div style={{ padding: '12px 14px', background: 'rgba(0, 186, 242, 0.08)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 186, 242, 0.2)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      🔒 Safe Demo Environment: Zero credentials or CVVs requested. Ready for 1-click test authorization.
                    </div>
                  </div>
                )}

                {/* View 3: Campus Desk */}
                {paymentMethod === 'campus_desk' && (
                  <div style={{ maxWidth: '440px', margin: '0 auto 24px', textAlign: 'center' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px' }}>
                      Spot Counter Cash / Card Payment
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                      Reserve your ticket pass now with "Payment at Venue Desk" status. Pay upon reporting at the gate counter.
                    </p>
                    <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', color: '#10b981', fontSize: '0.82rem', fontWeight: 600 }}>
                      ✓ Seat reserved. Official printed tax invoice provided at campus counter.
                    </div>
                  </div>
                )}

                {/* Dual Simulation Buttons (For Evaluation Demonstration) */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                  <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Viva Demo Options (Test both paths):
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <button
                      type="button"
                      disabled={isVerifyingPayment}
                      onClick={handleSimulatePaymentSuccess}
                      className="btn btn-primary btn-lg"
                      style={{
                        background: '#002970',
                        color: '#00baf2',
                        border: '1px solid #00baf2',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      {isVerifyingPayment ? (
                        <>
                          <span className="spinner" style={{ width: '16px', height: '16px', border: '2px solid #00baf2', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}></span>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={18} color="#00baf2" />
                          <span>Simulate Success (Pay {formatPrice(totalAmount)})</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isVerifyingPayment}
                      onClick={handleSimulatePaymentFailure}
                      className="btn btn-outline btn-lg"
                      style={{
                        borderColor: 'var(--accent-rose)',
                        color: 'var(--accent-rose)',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <XCircle size={18} />
                      <span>Simulate Payment Failure</span>
                    </button>
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '14px' }}>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn btn-ghost btn-sm"
                    >
                      <ArrowLeft size={14} />
                      <span>Back to Pass Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CONFIRMED DIGITAL BOARDING PASS TICKET */}
        {step === 3 && confirmedBooking && (
          <div className="animate-scale-in" style={{ maxWidth: '850px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <CheckCircle2 size={32} />
            </div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.4rem)', fontWeight: 800, marginBottom: '6px', letterSpacing: '-0.5px' }}>
              Booking Confirmed
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', maxWidth: '580px', margin: '0 auto 28px', fontSize: '0.95rem' }}>
              Your digital boarding pass with unique gate verification QR code has been issued. Present or scan this pass at the college venue checkpoint.
            </p>

            {/* Digital Ticket Component */}
            <DigitalTicket booking={confirmedBooking} />

            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', marginTop: '32px', flexWrap: 'wrap' }}>
              <Link to="/my-bookings" className="btn btn-primary">
                <Ticket size={17} />
                <span>View in My Bookings</span>
              </Link>
              <Link to="/explore" className="btn btn-outline">
                <span>Explore More Events</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
