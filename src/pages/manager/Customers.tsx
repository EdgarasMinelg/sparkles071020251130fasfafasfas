import React from 'react';
import { Users, Plus } from 'lucide-react';

export const Customers: React.FC = () => {
  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Customers</h1>
            <p className="mt-2 text-white/60">Manage customer information</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-medium transition hover:bg-white/15">
            <Plus className="h-5 w-5" />
            New Customer
          </button>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/5 p-12 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5">
            <Users className="h-8 w-8 text-white/60" />
          </div>
          <p className="mt-4 text-white/60">Customer management coming soon</p>
        </div>
      </div>
    </div>
  );
};
