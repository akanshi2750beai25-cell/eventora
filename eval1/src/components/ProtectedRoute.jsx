import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Simple ProtectedRoute component for Student & Faculty Admin access control.
 * - requireFaculty: Only Faculty Admin (Akanshi) can access this route.
 * - requireAuth: User must be logged in.
 */
export default function ProtectedRoute({ children, requireFaculty = false, requireAuth = false }) {
  const { isAuthenticated, isFacultyAdmin } = useAuth();

  if ((requireAuth || requireFaculty) && !isAuthenticated) {
    return (
      <div className="section-py" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '520px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '40px 28px' }}>
            <Lock size={44} color="var(--primary-teal-light)" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ marginBottom: '10px' }}>Login Required</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Please sign in to access this page.
            </p>
            <Link to="/login" className="btn btn-primary">
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (requireFaculty && !isFacultyAdmin) {
    return (
      <div className="section-py" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '540px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '40px 28px', borderColor: 'var(--accent-rose)' }}>
            <ShieldAlert size={48} color="var(--accent-rose)" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ marginBottom: '10px' }}>Faculty Admin Access Only</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Students cannot host events or access the Admin Portal. Please sign in with the authorized Faculty Admin account (<strong>Akanshi</strong>) to continue.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-outline">
                <ArrowLeft size={16} />
                <span>Back to Home</span>
              </Link>
              <Link to="/login" className="btn btn-primary">
                <span>Faculty Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
