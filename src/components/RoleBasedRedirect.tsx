import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const RoleBasedRedirect: React.FC = () => {
  const { role, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && role) {
      const targetPath = role === 'operative' ? '/operative/jobs' : '/manager/dashboard';
      navigate(targetPath, { replace: true });
    }
  }, [role, loading, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
        <p className="mt-4 text-sm text-white/60">Redirecting...</p>
      </div>
    </div>
  );
};
