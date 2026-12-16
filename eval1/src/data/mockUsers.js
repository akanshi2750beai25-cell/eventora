// ==========================================================================
// MOCK USERS & TEAM PROFILES
// Student accounts + Authorized Faculty Admin (Akanshi)
// ==========================================================================

export const FACULTY_ADMIN_EMAIL = 'akanshi.faculty@eventora.edu';

export const mockUsers = [
  {
    id: 'user-mridul',
    name: 'Mridul Verma',
    email: 'mridul.cse@eventora.edu',
    role: 'student',
    isAuthorizedFaculty: false,
    rollNo: '2026-CSE-058',
    college: 'Chitkara University',
    department: 'Computer Science & Engineering',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98123 77890',
    bio: 'Student member focusing on Explore Events, Categories, Search, Filters, and Event Details.',
    interests: ['Technology', 'Gaming', 'Sports', 'Workshops'],
    teamRole: 'Explore Events, Categories & Event Details'
  },
  {
    id: 'user-priyanshi',
    name: 'Priyanshi Saxena',
    email: 'priyanshi.cse@eventora.edu',
    role: 'student',
    isAuthorizedFaculty: false,
    rollNo: '2026-CSE-084',
    college: 'Chitkara University',
    department: 'Computer Science & Engineering',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98765 11223',
    bio: 'Student member focusing on Login, Registration, Profile, Individual & Group Booking, and Bill Splitting.',
    interests: ['Cultural', 'Music', 'Business', 'Technology'],
    teamRole: 'Auth, Profile, Booking & Bill Splitting'
  },
  {
    id: 'user-kuvum',
    name: 'Kuvum Rajput',
    email: 'kuvum.cse@eventora.edu',
    role: 'student',
    isAuthorizedFaculty: false,
    rollNo: '2026-CSE-019',
    college: 'Chitkara University',
    department: 'Computer Science & Engineering',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98123 45678',
    bio: 'Student member focusing on QR Generation & Scanning, Ticket Verification, Dashboards & Refunds.',
    interests: ['Technology', 'Business', 'Sports', 'Music'],
    teamRole: 'QR Scanner, Dashboards & Refund Tracking'
  },
  {
    id: 'user-akanshi-faculty',
    name: 'Akanshi (Faculty Admin)',
    email: FACULTY_ADMIN_EMAIL,
    role: 'admin',
    isAuthorizedFaculty: true,
    rollNo: 'FAC-AKANSHI-01',
    college: 'Chitkara University',
    department: 'Computer Science & Engineering (Faculty Coordinator)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98765 43210',
    bio: 'Authorized Faculty Admin: Manages event creation, approvals, Admin Portal, navigation, theme, and production build.',
    interests: ['Education', 'Technology', 'Cultural', 'Sports'],
    teamRole: 'Faculty Admin, Architecture, Theme & Testing'
  }
];
