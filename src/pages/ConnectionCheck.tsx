import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export const ConnectionCheck: React.FC = () => {
  const { user, systemUser, role, loading } = useAuth();
  const [supabaseUrlDetected, setSupabaseUrlDetected] = useState(false);

  useEffect(() => {
    const url = import.meta.env.VITE_SUPABASE_URL;
    setSupabaseUrlDetected(!!url);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-lg bg-white p-6 shadow-lg">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">Connection Check</h1>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <span className="font-medium text-gray-700">Supabase URL Detected</span>
              <span className={supabaseUrlDetected ? 'text-green-600' : 'text-red-600'}>
                {supabaseUrlDetected ? '✅' : '❌'}
              </span>
            </div>

            <div className="flex items-center justify-between border-b pb-3">
              <span className="font-medium text-gray-700">Auth Loading</span>
              <span className="text-gray-600">{loading ? 'Yes' : 'No'}</span>
            </div>

            <div className="flex items-center justify-between border-b pb-3">
              <span className="font-medium text-gray-700">Session Status</span>
              <span className={user ? 'text-green-600' : 'text-gray-400'}>
                {user ? 'Signed In' : 'Not Signed In'}
              </span>
            </div>

            {user && systemUser && (
              <>
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">User ID</span>
                  <span className="font-mono text-sm text-gray-600">{systemUser.id}</span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">Email</span>
                  <span className="text-gray-600">{systemUser.email}</span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">Display Name</span>
                  <span className="text-gray-600">{systemUser.display_name}</span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">Role</span>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                    {role}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">Active</span>
                  <span className={systemUser.is_active ? 'text-green-600' : 'text-red-600'}>
                    {systemUser.is_active ? '✅' : '❌'}
                  </span>
                </div>

                {systemUser.default_van_id && (
                  <div className="flex items-center justify-between border-b pb-3">
                    <span className="font-medium text-gray-700">Default Van ID</span>
                    <span className="font-mono text-sm text-gray-600">{systemUser.default_van_id}</span>
                  </div>
                )}
              </>
            )}

            {!user && !loading && (
              <div className="mt-4 rounded-md bg-yellow-50 p-4">
                <p className="text-sm text-yellow-800">
                  Not signed in. Visit <a href="/sign-in" className="font-medium underline">/sign-in</a> to authenticate.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 border-t pt-4">
            <h2 className="mb-2 font-semibold text-gray-900">Test Users</h2>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>admin@sparkles.com / admin123</li>
              <li>manager@sparkles.com / manager123</li>
              <li>operative@sparkles.com / operative123</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
