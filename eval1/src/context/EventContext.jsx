import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialEvents, initialReviews } from '../data/eventsData';
import { generateTicketId } from '../utils/helpers';

const EventContext = createContext();

export function EventProvider({ children }) {
  // 1. Events State with LocalStorage (Smart Seed & User Event Merge)
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('eventora_events');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const initialIds = new Set(initialEvents.map((e) => e.id));
          const userCreated = parsed.filter((e) => !initialIds.has(e.id));
          // If stored events count is less than initialEvents, ensure all 54 seed events are present
          if (parsed.length < initialEvents.length) {
            return [...userCreated, ...initialEvents];
          }
          return parsed;
        }
      }
      return initialEvents;
    } catch {
      return initialEvents;
    }
  });

  // 2. Bookings State (Digital Tickets & Group Bookings)
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('eventora_bookings');
      if (saved) return JSON.parse(saved);

      // Default sample bookings
      return [
        {
          id: 'bk-101',
          bookingId: 'EVT-2026-N89B',
          eventId: 'evt-1',
          eventTitle: 'National AI & Machine Learning Summit 2026',
          category: 'Technology',
          date: '2026-11-18',
          time: '09:30 AM',
          venue: 'Main Auditorium, Campus Block A',
          city: 'Chandigarh',
          attendeeName: 'Akanshi Gupta',
          attendeeEmail: 'akanshi.cse@eventora.edu',
          studentId: '2026-CSE-AIML-042',
          ticketTier: 'Student Pass',
          quantity: 2,
          unitPrice: 199,
          totalAmount: 398,
          paymentMethod: 'Paytm UPI',
          transactionRef: 'PTM892104829104',
          status: 'Confirmed',
          bookedAt: '2026-10-18T10:30:00.000Z',
          isGroupBooking: false,
          checkedIn: false
        },
        {
          id: 'bk-102',
          bookingId: 'EVT-2026-GRP4',
          eventId: 'evt-2',
          eventTitle: 'Pulse 2026 — Annual College Rock & Fusion Fest',
          category: 'Music',
          date: '2026-11-22',
          time: '06:00 PM',
          venue: 'Campus Open Air Amphitheatre',
          city: 'Chandigarh',
          attendeeName: 'Akanshi Gupta',
          attendeeEmail: 'akanshi.cse@eventora.edu',
          studentId: '2026-CSE-AIML-042',
          ticketTier: 'General Entry',
          quantity: 4,
          unitPrice: 249,
          totalAmount: 996,
          paymentMethod: 'Paytm UPI',
          transactionRef: 'PTM481903829184',
          status: 'Confirmed',
          bookedAt: '2026-10-19T14:15:00.000Z',
          isGroupBooking: true,
          checkedIn: false,
          groupName: 'Hostel 4 Squad',
          groupAttendees: [
            { name: 'Akanshi Gupta', studentId: '2026-CSE-042', share: 249 },
            { name: 'Mridul Verma', studentId: '2026-CSE-058', share: 249 },
            { name: 'Priyanshi Saxena', studentId: '2026-CSE-084', share: 249 },
            { name: 'Kuvum Rajput', studentId: '2026-CSE-019', share: 249 }
          ]
        }
      ];
    } catch {
      return [];
    }
  });

  // 3. Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('eventora_wishlist');
      return saved ? JSON.parse(saved) : ['evt-1', 'evt-2'];
    } catch {
      return ['evt-1', 'evt-2'];
    }
  });

  // 4. Reviews State
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('eventora_reviews');
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  // 5. Toast Notifications
  const [toast, setToast] = useState(null);

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('eventora_events', JSON.stringify(events));
    } catch (e) {
      console.warn('Events storage error:', e);
    }
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem('eventora_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('Bookings storage error:', e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('eventora_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.warn('Wishlist storage error:', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('eventora_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.warn('Reviews storage error:', e);
    }
  }, [reviews]);

  // Toast Trigger
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Wishlist Functions
  const toggleWishlist = (eventId) => {
    setWishlist((prev) => {
      const exists = prev.includes(eventId);
      if (exists) {
        showToast('Removed from saved wishlist', 'info');
        return prev.filter((id) => id !== eventId);
      } else {
        showToast('Added to saved wishlist ❤️', 'success');
        return [...prev, eventId];
      }
    });
  };

  const isWishlisted = (eventId) => wishlist.includes(eventId);

  // Event CRUD Operations (Organizer / Admin)
  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      availableSeats: Number(eventData.totalSeats) || 100,
      totalSeats: Number(eventData.totalSeats) || 100,
      price: Number(eventData.price) || 0,
      isFeatured: false,
      isTrending: true,
      ticketTiers: eventData.ticketTiers || [
        { id: 'tier-std', name: 'Standard Pass', price: Number(eventData.price) || 0, perks: 'Standard event access' }
      ]
    };
    setEvents((prev) => [newEvent, ...prev]);
    showToast('Event created successfully!', 'success');
    return newEvent;
  };

  const updateEvent = (id, updatedData) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updatedData } : e))
    );
    showToast('Event updated successfully!', 'success');
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    showToast('Event deleted successfully', 'info');
  };

  const approveEvent = (id) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isApproved: true } : e))
    );
    showToast('Event approved for campus catalog', 'success');
  };

  const rejectEvent = (id) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isApproved: false } : e))
    );
    showToast('Event listing rejected', 'info');
  };

  // Booking Operations
  const createBooking = (bookingPayload) => {
    const newBooking = {
      ...bookingPayload,
      id: `bk-${Date.now()}`,
      bookingId: generateTicketId(),
      status: 'Confirmed',
      bookedAt: new Date().toISOString()
    };

    // Decrement available seats in event
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === bookingPayload.eventId) {
          const qty = Number(bookingPayload.quantity) || 1;
          return {
            ...e,
            availableSeats: Math.max(0, (e.availableSeats || 50) - qty)
          };
        }
        return e;
      })
    );

    setBookings((prev) => [newBooking, ...prev]);
    showToast('Pass confirmed! Digital ticket issued.', 'success');
    return newBooking;
  };

  // Cancellation & Refund Flow (Requirement #7)
  const cancelBooking = (bookingId, reason = 'Student requested cancellation') => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId || b.bookingId === bookingId) {
          return {
            ...b,
            status: 'Cancelled',
            refundStatus: 'Processing',
            refundAmount: b.totalAmount,
            cancellationReason: reason,
            cancelledAt: new Date().toISOString()
          };
        }
        return b;
      })
    );

    showToast('Booking cancelled. Demo refund initiated.', 'info');
  };

  // Admin / Organizer: Approve Refund
  const approveRefund = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, refundStatus: 'Refunded' } : b))
    );
    showToast('Refund approved and settled to attendee account.', 'success');
  };

  // Ticket Scanner & Check-In Operation (Requirement #7)
  const checkInTicket = (ticketId, selectedEventId = null) => {
    const cleanId = (ticketId || '').trim().toUpperCase();
    if (!cleanId) {
      showToast('Please enter or scan a valid Ticket ID', 'error');
      return { success: false, status: 'empty', message: 'Please enter or scan a valid Ticket ID.' };
    }

    // Match by bookingId (EVT-...) or id (bk-...) or bookingRef
    const found = bookings.find(
      (b) =>
        (b.bookingId && b.bookingId.toUpperCase() === cleanId) ||
        (b.id && b.id.toUpperCase() === cleanId) ||
        (b.bookingRef && b.bookingRef.toUpperCase() === cleanId)
    );

    if (!found) {
      showToast(`Invalid Ticket: #${cleanId} not found`, 'error');
      return {
        success: false,
        status: 'not_found',
        message: `Invalid Pass: No confirmed registration exists for pass #${cleanId}.`
      };
    }

    // Check event match if filtered by a specific event
    if (selectedEventId && selectedEventId !== 'all' && found.eventId !== selectedEventId) {
      showToast(`Mismatched Event Pass: Ticket is for "${found.eventTitle}"`, 'error');
      return {
        success: false,
        status: 'wrong_event',
        booking: found,
        message: `Event Mismatch: This pass was issued for "${found.eventTitle}". Gate entry rejected for current event.`
      };
    }

    // Check cancellation
    if (found.status === 'Cancelled' || found.refundStatus === 'Refunded') {
      showToast('Entry Denied: Booking was cancelled', 'error');
      return {
        success: false,
        status: 'cancelled',
        booking: found,
        message: `Cancelled Pass: This booking was cancelled by attendee. Entry strictly prohibited.`
      };
    }

    // Check confirmed payment status
    if (found.status !== 'Confirmed') {
      showToast('Entry Denied: Payment not confirmed', 'error');
      return {
        success: false,
        status: 'unconfirmed',
        booking: found,
        message: `Payment Incomplete: Booking status is "${found.status}". Please verify payment receipt.`
      };
    }

    // Check if already checked in
    if (found.checkedIn) {
      const timeStr = found.checkedInAt
        ? new Date(found.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : 'earlier';
      showToast(`⚠️ Duplicate Entry: Pass was already scanned at ${timeStr}`, 'error');
      return {
        success: false,
        status: 'already_used',
        booking: found,
        message: `⚠️ ALREADY CHECKED IN: This pass was scanned at ${timeStr}. Duplicate entry is prohibited!`
      };
    }

    // Successfully check-in
    const checkInTime = new Date().toISOString();
    setBookings((prev) =>
      prev.map((b) =>
        b.id === found.id || b.bookingId === found.bookingId
          ? { ...b, checkedIn: true, checkedInAt: checkInTime }
          : b
      )
    );

    showToast(`Gate Verified! Welcome ${found.attendeeName} 🎉`, 'success');
    return {
      success: true,
      status: 'valid',
      booking: { ...found, checkedIn: true, checkedInAt: checkInTime },
      message: `Verified! Entry authorized for ${found.attendeeName} (${found.ticketTier || 'General Pass'}).`
    };
  };

  // Add Review
  const addReview = (eventId, reviewData) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      eventId,
      ...reviewData,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews((prev) => [newReview, ...prev]);

    // Recalculate event average rating
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id === eventId) {
          const currentCount = e.reviewsCount || 0;
          const currentRating = e.rating || 5;
          const newRating = Number(
            ((currentRating * currentCount + Number(reviewData.rating)) / (currentCount + 1)).toFixed(1)
          );
          return {
            ...e,
            rating: newRating,
            reviewsCount: currentCount + 1
          };
        }
        return e;
      })
    );

    showToast('Review submitted! Thank you.', 'success');
  };

  // Demo Reset Button (Requirement #17: 1-click button so user can repeat live presentation)
  const resetDemoData = () => {
    try {
      localStorage.removeItem('eventora_events');
      localStorage.removeItem('eventora_bookings');
      localStorage.removeItem('eventora_wishlist');
      localStorage.removeItem('eventora_reviews');
      setEvents(initialEvents);
      setWishlist(['evt-1', 'evt-2']);
      setBookings([
        {
          id: 'bk-101',
          bookingId: 'EVT-2026-N89B',
          eventId: 'evt-1',
          eventTitle: 'National AI & Machine Learning Summit 2026',
          category: 'Technology',
          date: '2026-11-18',
          time: '09:30 AM',
          venue: 'Main Auditorium, Campus Block A',
          city: 'Chandigarh',
          attendeeName: 'Akanshi Gupta',
          attendeeEmail: 'akanshi.cse@eventora.edu',
          studentId: '2026-CSE-AIML-042',
          ticketTier: 'Student Pass',
          quantity: 2,
          unitPrice: 199,
          totalAmount: 398,
          paymentMethod: 'Paytm UPI',
          transactionRef: 'PTM892104829104',
          status: 'Confirmed',
          bookedAt: '2026-10-18T10:30:00.000Z',
          isGroupBooking: false,
          checkedIn: false
        }
      ]);
      showToast('Demo data reset to fresh state! Ready for presentation.', 'info');
    } catch (e) {
      console.warn('Reset error:', e);
    }
  };

  return (
    <EventContext.Provider
      value={{
        events,
        bookings,
        wishlist,
        reviews,
        toast,
        showToast,
        toggleWishlist,
        isWishlisted,
        addEvent,
        updateEvent,
        deleteEvent,
        approveEvent,
        rejectEvent,
        createBooking,
        cancelBooking,
        approveRefund,
        checkInTicket,
        addReview,
        resetDemoData
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}
