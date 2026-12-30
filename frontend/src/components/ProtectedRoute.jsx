import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Reads verified session state from AuthContext (single source of truth).
 * Redirects to /sign-in if not authenticated.
 */
export default function ProtectedRoute({ children }) {
  const { user, status } = useAuth();

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center text-sm text-[#7B776F]">
        Verifying your studio session...
      </div>
    );
  }

  if (status === 'unauthed') {
    return <Navigate to="/sign-in" replace />;
  }

  return React.isValidElement(children)
    ? React.cloneElement(children, { user })
    : children;
}
