import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers, FACULTY_ADMIN_EMAIL } from '../data/mockUsers';

const AuthContext = createContext();

const AUTHORIZED_FACULTY_EMAILS = [
  FACULTY_ADMIN_EMAIL.toLowerCase(),
  'akanshi.cse@eventora.edu',
  'akanshi@eventora.edu'
];

function isAuthorizedFacultyEmail(email) {
  const clean = (email || '').trim().toLowerCase();
  return AUTHORIZED_FACULTY_EMAILS.includes(clean) || clean.startsWith('akanshi@');
}

export function AuthProvider({ children }) {
  // Load saved user from localStorage or default to first student account
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('eventora_auth_user');
      if (!savedUser) return mockUsers[0];
      const parsed = JSON.parse(savedUser);
      if (parsed && isAuthorizedFacultyEmail(parsed.email)) {
        return { ...parsed, role: 'admin', isAuthorizedFaculty: true };
      }
      return parsed;
    } catch {
      return mockUsers[0];
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('eventora_auth_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('eventora_auth_user');
      }
    } catch (e) {
      console.warn('Auth localStorage error:', e);
    }
  }, [user]);

  // Only the authorized Faculty Admin (Akanshi) gets admin & host privileges
  const isFacultyAdmin =
    Boolean(user) &&
    user.role === 'admin' &&
    isAuthorizedFacultyEmail(user.email);

  /**
   * Login function:
   * Only Akanshi's authorized faculty email logs in as Faculty Admin.
   * All other users log in as Student.
   */
  const login = (email) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const facultyProfile = mockUsers.find((u) => u.role === 'admin');

    if (isAuthorizedFacultyEmail(cleanEmail)) {
      const adminUser = {
        ...facultyProfile,
        email: cleanEmail
      };
      setUser(adminUser);
      return { success: true, user: adminUser };
    }

    const matched = mockUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.role === 'student'
    );

    if (matched) {
      setUser(matched);
      return { success: true, user: matched };
    }

    const studentUser = {
      id: `user-${Date.now()}`,
      name: cleanEmail.split('@')[0].replace('.', ' ') || 'Student',
      email: cleanEmail,
      role: 'student',
      isAuthorizedFaculty: false,
      college: 'Chitkara University',
      department: 'Computer Science & Engineering',
      rollNo: `2026-CSE-${Math.floor(100 + Math.random() * 900)}`,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      interests: ['Technology', 'Music', 'Workshops']
    };

    setUser(studentUser);
    return { success: true, user: studentUser };
  };

  /**
   * Register new student (always assigned 'student' role)
   */
  const register = (userData) => {
    const newStudent = {
      id: `user-${Date.now()}`,
      ...userData,
      role: 'student',
      isAuthorizedFaculty: false,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      interests: userData.interests || ['Technology', 'Music']
    };
    setUser(newStudent);
    return { success: true, user: newStudent };
  };

  /**
   * Update profile info (keeps role & faculty flag safe)
   */
  const updateProfile = (updatedFields) => {
    setUser((prev) => {
      if (!prev) return prev;
      const { role: _ignoreRole, isAuthorizedFaculty: _ignoreFlag, ...safeFields } = updatedFields;
      return {
        ...prev,
        ...safeFields
      };
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        role: user?.role || 'guest',
        isFacultyAdmin,
        login,
        register,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
