import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Sparkles, Heart, Ticket, User,
  Menu, X, LogOut, ChevronDown, Sun, Moon, Building2, Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, isAuthenticated, isFacultyAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="nav-brand-logo-icon">
            <Sparkles size={20} />
          </div>
          <div>
            EVENTORA<span style={{ color: 'var(--primary-teal-light)' }}>.</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="nav-links-desktop" aria-label="Main Navigation">
          <NavLink to="/" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/explore" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Explore Events
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            Events
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}>
            About
          </NavLink>
        </nav>

        {/* Right Actions: Faculty Host Event (Admin only), Wishlist, Tickets, User Menu, Theme Toggle */}
        <div className="nav-actions">
          {/* Host Event button shown ONLY to authorized Faculty Admin (Akanshi) */}
          {isFacultyAdmin && (
            <Link
              to="/create-event"
              className="btn btn-primary btn-sm nav-create-event-btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 700 }}
            >
              <Plus size={15} />
              <span>Host Event</span>
            </Link>
          )}

          {/* Quick Icon Shortcuts (without notification badges) */}
          <Link
            to="/wishlist"
            className="nav-icon-btn"
            aria-label="View Wishlist"
            title="Wishlist"
          >
            <Heart size={18} />
          </Link>

          <Link
            to="/my-bookings"
            className="nav-icon-btn"
            aria-label="View Tickets"
            title="My Tickets"
          >
            <Ticket size={18} color="var(--primary-teal-light)" />
          </Link>

          {/* User Auth Dropdown */}
          {isAuthenticated && user ? (
            <div className="user-menu-wrap">
              <button
                type="button"
                className="user-avatar-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
                aria-label="User profile menu"
              >
                <div className="user-avatar-circle">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </button>

              {userDropdownOpen && (
                <div className="user-menu-dropdown animate-scale-in">
                  <div className="user-menu-header">
                    <div className="user-menu-name">{user.name}</div>
                    <div className="user-menu-email">{user.email}</div>
                    <div className="user-menu-role">
                      <span className="badge" style={{ textTransform: 'capitalize' }}>
                        {isFacultyAdmin ? 'Faculty Admin' : 'Student'} • {user.college || 'Chitkara University'}
                      </span>
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    className="user-menu-item"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <User size={16} />
                    <span>Profile</span>
                  </Link>

                  <Link
                    to="/my-bookings"
                    className="user-menu-item"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <Ticket size={16} />
                    <span>Tickets</span>
                  </Link>

                  <Link
                    to="/wishlist"
                    className="user-menu-item"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <Heart size={16} />
                    <span>Wishlist</span>
                  </Link>

                  {isFacultyAdmin && (
                    <>
                      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '6px 0' }} />
                      <Link
                        to="/create-event"
                        className="user-menu-item"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <Plus size={16} color="var(--primary-teal-light)" />
                        <span>Host / Create Event</span>
                      </Link>
                      <Link
                        to="/organizer/dashboard"
                        className="user-menu-item"
                        onClick={() => setUserDropdownOpen(false)}
                      >
                        <Building2 size={16} color="var(--primary-teal-light)" />
                        <span>Manage Events</span>
                      </Link>
                    </>
                  )}

                  <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '6px 0' }} />

                  <button type="button" className="user-menu-item logout" onClick={handleLogout}>
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </div>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            className="nav-icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle Dark / Light Theme"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={18} color="var(--accent-gold)" /> : <Moon size={18} color="var(--primary-teal-light)" />}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="nav-icon-btn hamb"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer animate-fade-in">
          <NavLink to="/" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/explore" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Explore Events
          </NavLink>
          <NavLink to="/categories" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Events
          </NavLink>
          <NavLink to="/about" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/wishlist" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Wishlist
          </NavLink>
          <NavLink to="/my-bookings" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Tickets
          </NavLink>
          <NavLink to="/profile" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
            Profile
          </NavLink>

          {isFacultyAdmin && (
            <>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '4px 0' }} />
              <NavLink to="/create-event" className="nav-link-item" onClick={() => setMobileMenuOpen(false)}>
                Host Event
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
}
