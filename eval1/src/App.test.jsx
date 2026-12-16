import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import OrganizerDashboard from './pages/OrganizerDashboard';
import CreateEvent from './pages/CreateEvent';
import { FACULTY_ADMIN_EMAIL } from './data/mockUsers';
import { formatPrice, calculateEqualSplit, generateTicketId } from './utils/helpers';

function renderWithProviders(ui, initialUser = null) {
  if (initialUser) {
    localStorage.setItem('eventora_auth_user', JSON.stringify(initialUser));
  } else {
    localStorage.removeItem('eventora_auth_user');
  }

  return render(
    <MemoryRouter>
      <ThemeProvider>
        <AuthProvider>
          <EventProvider>{ui}</EventProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Navbar, Theme & Faculty Access Tests (Akanshi)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders simplified student navigation links without duplicate Wishlist/Tickets text, Contact, or Notifications', () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Explore Events')).toBeInTheDocument();
    expect(screen.getByText('Events')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByLabelText('View Wishlist')).toBeInTheDocument();
    expect(screen.getByLabelText('View Tickets')).toBeInTheDocument();

    expect(screen.queryByText('Contact')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('View Notifications')).not.toBeInTheDocument();
    expect(screen.queryByText('Host Event')).not.toBeInTheDocument();
  });

  it('toggles dark and light mode and saves theme in localStorage', () => {
    renderWithProviders(<Navbar />);
    const toggleBtn = screen.getByLabelText('Toggle Dark / Light Theme');

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    fireEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('eventora_theme')).toBe('light');
  });

  it('blocks students from Faculty Admin routes and allows Akanshi', () => {
    const { unmount } = renderWithProviders(
      <ProtectedRoute requireFaculty>
        <div>Secret Admin Portal</div>
      </ProtectedRoute>,
      { name: 'Mridul', email: 'mridul.cse@eventora.edu', role: 'student' }
    );

    expect(screen.getByText('Faculty Admin Access Only')).toBeInTheDocument();
    expect(screen.queryByText('Secret Admin Portal')).not.toBeInTheDocument();
    unmount();

    // Authorized Faculty Admin (Akanshi) should be allowed and see Host Event
    const { unmount: unmountAdmin } = renderWithProviders(
      <ProtectedRoute requireFaculty>
        <div>Secret Admin Portal</div>
      </ProtectedRoute>,
      { name: 'Akanshi', email: FACULTY_ADMIN_EMAIL, role: 'admin', isAuthorizedFaculty: true }
    );

    expect(screen.getByText('Secret Admin Portal')).toBeInTheDocument();
    unmountAdmin();

    // Also works when logging in with akanshi@... email
    renderWithProviders(<Navbar />, { name: 'akanshi', email: 'akanshi@eventora.edu', role: 'student' });
    expect(screen.getByText('Host Event')).toBeInTheDocument();
  });
});

describe('Booking & Bill Splitting Tests (Priyanshi)', () => {
  it('formats zero price as FREE and positive price with rupee symbol', () => {
    expect(formatPrice(0)).toBe('FREE');
    expect(formatPrice(499)).toBe('₹499');
  });

  it('splits group booking bill equally with exact remainder distribution', () => {
    const attendees = [{ name: 'Priyanshi' }, { name: 'Mridul' }, { name: 'Kuvum' }];
    const result = calculateEqualSplit(1000, attendees);

    expect(result).toHaveLength(3);
    expect(result[0].share).toBe(334);
    expect(result[1].share).toBe(333);
    expect(result[2].share).toBe(333);
    expect(result.reduce((sum, item) => sum + item.share, 0)).toBe(1000);
  });

  it('generates a valid unique EVENTORA ticket ID', () => {
    expect(generateTicketId()).toMatch(/^EVT-2026-[A-Z0-9]{5}$/);
  });
});

describe('Dashboard & QR Ticket Verification Tests (Kuvum)', () => {
  const facultyUser = {
    id: 'user-akanshi-faculty',
    name: 'Akanshi (Faculty Admin)',
    email: FACULTY_ADMIN_EMAIL,
    role: 'admin',
    isAuthorizedFaculty: true
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('renders Admin Dashboard with event approval, rejection, and refund tabs', () => {
    renderWithProviders(<AdminDashboard />, facultyUser);

    expect(screen.getByText('Campus Administration & Moderation')).toBeInTheDocument();
    expect(screen.getAllByText('Approve').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Reject').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /Refund Queue/i }));
    expect(screen.getByText('Cancellations & Refund Status Tracking')).toBeInTheDocument();
  });

  it('renders Organizer QR Gate Scanner and verifies a valid ticket pass', () => {
    renderWithProviders(<OrganizerDashboard defaultTab="scanner" />, facultyUser);

    expect(screen.getByText('Manual Ticket Verification')).toBeInTheDocument();

    const input = screen.getByPlaceholderText('e.g. EVT-2026-N89B');
    fireEvent.change(input, { target: { value: 'EVT-2026-N89B' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify Pass & Check-In/i }));

    expect(screen.getByText(/GATE ENTRY AUTHORIZED/i)).toBeInTheDocument();
  });

  it('allows Faculty Host (Akanshi) to create a new event with short description', () => {
    renderWithProviders(<CreateEvent />, facultyUser);

    expect(screen.getByText('Create New Event')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Event Title/i), {
      target: { value: 'React Beginner Bootcamp' }
    });
    fireEvent.change(screen.getByLabelText(/Short Description/i), {
      target: { value: 'Learn React hooks and routing.' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Publish Event/i }));

    const saved = JSON.parse(localStorage.getItem('eventora_events'));
    expect(saved[0].title).toBe('React Beginner Bootcamp');
    expect(saved[0].description).toBe('Learn React hooks and routing.');
  });
});
