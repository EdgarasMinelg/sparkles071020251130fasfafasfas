import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
          <p className="mt-2 text-white/60">Configure system settings and preferences</p>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/5 p-12 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5">
            <SettingsIcon className="h-8 w-8 text-white/60" />
          </div>
          <p className="mt-4 text-white/60">Settings panel coming soon</p>
        </div>
      </div>
    </div>
  );
};
