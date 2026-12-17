import React, { useState, useEffect } from 'react';

export default function Countdown({ targetDate, targetTime = '00:00', label = 'Starts In' }) {
  const calculateTimeLeft = () => {
    try {
      const dateStr = targetDate ? `${targetDate} ${targetTime}` : new Date().toISOString();
      const difference = +new Date(dateStr) - +new Date();

      if (difference <= 0 || isNaN(difference)) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false
      };
    } catch {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  const { days, hours, minutes, seconds, isExpired } = timeLeft;

  if (isExpired) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', fontWeight: 700, fontSize: '0.85rem' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }}></span>
        Event in Progress or Concluded
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary-teal-light)' }}>
          ⏱️ {label}
        </span>
      )}
      <div className="countdown-box-group">
        <div className="countdown-box">
          <span className="countdown-num">{String(days).padStart(2, '0')}</span>
          <span className="countdown-lbl">Days</span>
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-muted)' }}>:</span>
        <div className="countdown-box">
          <span className="countdown-num">{String(hours).padStart(2, '0')}</span>
          <span className="countdown-lbl">Hours</span>
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-muted)' }}>:</span>
        <div className="countdown-box">
          <span className="countdown-num">{String(minutes).padStart(2, '0')}</span>
          <span className="countdown-lbl">Mins</span>
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-muted)' }}>:</span>
        <div className="countdown-box">
          <span className="countdown-num">{String(seconds).padStart(2, '0')}</span>
          <span className="countdown-lbl">Secs</span>
        </div>
      </div>
    </div>
  );
}
