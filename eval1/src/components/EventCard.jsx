import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Heart, Star, Users, ArrowRight, Tag, ShieldCheck } from 'lucide-react';
import { useEvents } from '../context/EventContext';
import { formatPrice, formatDate } from '../utils/helpers';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80';

function EventCard({ event, layout = 'grid' }) {
  const { toggleWishlist, isWishlisted } = useEvents();
  const navigate = useNavigate();
  const isFav = isWishlisted(event.id);
  const [imageSrc, setImageSrc] = useState(event.image || FALLBACK_POSTER);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(event.id);
  };

  const handleBookClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/booking/${event.id}`);
  };

  const isSoldOut = event.availableSeats !== undefined && event.availableSeats <= 0;

  return (
    <article className={`event-card ${layout === 'list' ? 'event-card-list' : ''} animate-fade-in`} aria-label={event.title}>
      {/* Media Thumbnail */}
      <div className="event-card-media">
        <img
          src={imageSrc}
          alt={event.title}
          className="event-card-img"
          loading="lazy"
          onError={() => setImageSrc(FALLBACK_POSTER)}
        />
        
        {/* Floating Badges */}
        <div className="event-card-badges">
          <span className="badge">{event.category}</span>
          {event.isTrending && (
            <span className="badge badge-trending">🔥 Trending</span>
          )}
          {event.price === 0 ? (
            <span className="badge badge-free" style={{ background: '#10b981', color: '#ffffff', fontWeight: 800 }}>
              FREE
            </span>
          ) : null}
        </div>

        {/* Favorite Heart Button */}
        <button
          type="button"
          className={`event-card-fav ${isFav ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFav ? 'Remove from wishlist' : 'Add to wishlist'}
          title={isFav ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={isFav ? '#ffffff' : 'transparent'} />
        </button>
      </div>

      {/* Card Content Body */}
      <div className="event-card-body">
        {/* Date & Time Chips */}
        <div className="event-card-meta">
          <div className="event-card-meta-item">
            <Calendar size={14} color="var(--primary-teal-light)" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="event-card-meta-item">
            <Clock size={14} color="var(--primary-purple)" />
            <span>{event.time}</span>
          </div>
        </div>

        {/* Title */}
        <Link to={`/event/${event.id}`} style={{ textDecoration: 'none' }}>
          <h3 className="event-card-title">{event.title}</h3>
        </Link>

        {/* Location & Venue */}
        <div className="event-card-location">
          <MapPin size={14} color="var(--text-muted)" />
          <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {event.venue}, {event.city}
          </span>
        </div>

        {/* Seats & Rating Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', marginTop: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-gold)' }}>
            <Star size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{event.rating || 5.0}</span>
            <span style={{ color: 'var(--text-muted)' }}>({event.reviewsCount || 0})</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: isSoldOut ? 'var(--accent-rose)' : event.availableSeats < 30 ? 'var(--accent-rose)' : 'var(--text-secondary)' }}>
            <Users size={14} />
            <span style={{ fontWeight: isSoldOut ? 700 : 500 }}>
              {isSoldOut ? 'Sold Out' : `${event.availableSeats} seats left`}
            </span>
          </div>
        </div>

        {/* Card Footer: Price & Actions */}
        <div className="event-card-footer">
          <div className="event-card-price">
            <span className="event-card-price-label">Price per person</span>
            <span className="event-card-price-val" style={{ color: event.price === 0 ? '#10b981' : 'var(--text-primary)' }}>
              {event.price === 0 ? 'FREE' : formatPrice(event.price)}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to={`/event/${event.id}`} className="btn btn-outline btn-sm">
              Details
            </Link>
            <button
              onClick={handleBookClick}
              className={`btn btn-sm ${isSoldOut ? 'btn-ghost' : 'btn-primary'}`}
              disabled={isSoldOut}
            >
              {isSoldOut ? 'Full' : 'Book'}
              {!isSoldOut && <ArrowRight size={14} />}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default React.memo(EventCard);
