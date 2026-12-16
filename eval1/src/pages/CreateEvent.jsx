import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, PlusCircle, Save } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';

const DEFAULT_POSTERS = [
  {
    label: 'Technology & Hackathon',
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    label: 'Music & Cultural',
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80'
  },
  {
    label: 'Workshops & Learning',
    url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80'
  },
  {
    label: 'Sports & Campus Fest',
    url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80'
  }
];

export default function CreateEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, addEvent, updateEvent, showToast } = useEvents();
  const { user } = useAuth();

  const isEditMode = Boolean(id);
  const existingEvent = isEditMode ? events.find((e) => e.id === id) : null;

  // Simple form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technology');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('2026-12-20');
  const [time, setTime] = useState('10:00 AM');
  const [venue, setVenue] = useState('Main Auditorium, Block A');
  const [city, setCity] = useState('Chandigarh');
  const [totalSeats, setTotalSeats] = useState(100);
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState(DEFAULT_POSTERS[0].url);
  const [error, setError] = useState('');

  // Fill existing values when editing an event
  useEffect(() => {
    if (existingEvent) {
      setTitle(existingEvent.title || '');
      setCategory(existingEvent.category || 'Technology');
      setDescription(existingEvent.description || '');
      setDate(existingEvent.date || '2026-12-20');
      setTime(existingEvent.time || '10:00 AM');
      setVenue(existingEvent.venue || '');
      setCity(existingEvent.city || 'Chandigarh');
      setTotalSeats(existingEvent.totalSeats || 100);
      setPrice(Number(existingEvent.price) || 0);
      setImage(existingEvent.image || DEFAULT_POSTERS[0].url);
    }
  }, [existingEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !description.trim() || !venue.trim() || !date) {
      setError('Please fill in Title, Description, Date, and Venue.');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    if (date < today) {
      setError('Event date cannot be in the past.');
      return;
    }

    const parsedSeats = Number(totalSeats) || 50;
    const parsedPrice = Math.max(0, Number(price) || 0);

    const eventData = {
      title: title.trim(),
      category,
      description: description.trim(),
      date,
      time: time.trim() || '10:00 AM',
      venue: venue.trim(),
      city: city.trim() || 'Chandigarh',
      totalSeats: parsedSeats,
      availableSeats: isEditMode && existingEvent ? existingEvent.availableSeats : parsedSeats,
      price: parsedPrice,
      image: image.trim() || DEFAULT_POSTERS[0].url,
      status: 'Upcoming',
      isApproved: true,
      tags: [category, 'Campus Event'],
      organizer: {
        name: user?.name || 'Akanshi (Faculty Admin)',
        verified: true,
        avatar: user?.avatar || '',
        contact: user?.email || 'akanshi.faculty@eventora.edu'
      },
      ticketTiers: [
        {
          id: 'tier-std',
          name: parsedPrice === 0 ? 'Free Student Pass' : 'Standard Pass',
          price: parsedPrice,
          perks: 'Full event access & digital QR pass'
        }
      ]
    };

    if (isEditMode) {
      updateEvent(id, eventData);
      showToast('Event updated successfully!', 'success');
      navigate(`/event/${id}`);
    } else {
      const created = addEvent(eventData);
      showToast('Event published successfully!', 'success');
      navigate(`/event/${created.id}`);
    }
  };

  return (
    <div className="section-py" style={{ minHeight: '80vh', background: 'var(--bg-main)' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="btn btn-outline btn-sm"
          style={{ marginBottom: '20px' }}
        >
          <ArrowLeft size={15} />
          <span>Back</span>
        </button>

        <div className="card" style={{ padding: '32px' }}>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, marginBottom: '6px' }}>
            {isEditMode ? 'Edit Event' : 'Create New Event'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
            Hosted by <strong>{user?.name || 'Akanshi (Faculty Admin)'}</strong>. Add event details below to publish on EVENTORA.
          </p>

          {error && (
            <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'rgba(225, 29, 72, 0.12)', color: 'var(--accent-rose)', fontSize: '0.88rem', marginBottom: '18px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="event-title">Event Title *</label>
              <input
                id="event-title"
                type="text"
                className="form-input"
                placeholder="e.g. Campus Web Dev Workshop 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="event-category">Category *</label>
              <select
                id="event-category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Technology">Technology</option>
                <option value="Workshops">Workshops</option>
                <option value="Music">Music</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="Business">Business</option>
                <option value="Education">Education</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="event-description">Short Description *</label>
              <textarea
                id="event-description"
                className="form-textarea"
                rows={3}
                placeholder="Write a short description about what this event is about..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="event-date">Date *</label>
                <input
                  id="event-date"
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-time">Time *</label>
                <input
                  id="event-time"
                  type="text"
                  className="form-input"
                  placeholder="10:00 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="event-venue">Venue *</label>
                <input
                  id="event-venue"
                  type="text"
                  className="form-input"
                  placeholder="Main Auditorium"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-city">City</label>
                <input
                  id="event-city"
                  type="text"
                  className="form-input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="event-seats">Total Seats</label>
                <input
                  id="event-seats"
                  type="number"
                  min="1"
                  className="form-input"
                  value={totalSeats}
                  onChange={(e) => setTotalSeats(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="event-price">Ticket Price (₹ — 0 for Free)</label>
                <input
                  id="event-price"
                  type="number"
                  min="0"
                  className="form-input"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label" htmlFor="event-poster">Poster Theme</label>
              <select
                id="event-poster"
                className="form-select"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              >
                {DEFAULT_POSTERS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-full btn-lg">
              {isEditMode ? <Save size={18} /> : <PlusCircle size={18} />}
              <span>{isEditMode ? 'Save Event Changes' : 'Publish Event'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
