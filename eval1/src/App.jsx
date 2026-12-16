import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Context
import { useEvents } from './context/EventContext';

// Core Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';

// Eager load Home for fast initial render
import Home from './pages/Home';

// Lazy loaded pages (Code Splitting - Lectures 73-78)
const Explore = lazy(() => import('./pages/Explore'));
const Categories = lazy(() => import('./pages/Categories'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Booking = lazy(() => import('./pages/Booking'));
const GroupBooking = lazy(() => import('./pages/GroupBooking'));
const Ticket = lazy(() => import('./pages/Ticket'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const OrganizerDashboard = lazy(() => import('./pages/OrganizerDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const About = lazy(() => import('./pages/About'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
      Loading page...
    </div>
  );
}

export default function App() {
  const { toast } = useEvents();

  return (
    <div className="app-layout">
      <Navbar />
      <main id="main-content" className="main-viewport">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public & Student Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/events" element={<Categories />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/group-booking/:id" element={<GroupBooking />} />
            <Route path="/ticket/:id" element={<Ticket />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute requireAuth>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* Faculty Admin Protected Routes (Akanshi only) */}
            <Route
              path="/create-event"
              element={
                <ProtectedRoute requireFaculty>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-event/:id"
              element={
                <ProtectedRoute requireFaculty>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/organizer/dashboard"
              element={
                <ProtectedRoute requireFaculty>
                  <OrganizerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/organizer/scanner"
              element={
                <ProtectedRoute requireFaculty>
                  <OrganizerDashboard defaultTab="scanner" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requireFaculty>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Toast toast={toast} />
    </div>
  );
}
