import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Building2,
  DollarSign,
  Settings,
  LogOut,
} from 'lucide-react';
import logoImage from '../../assets/images/sparkleslogomain.png';
import { CollapsibleNav } from '../CollapsibleNav';

export const ManagerShell: React.FC = () => {
  const { systemUser, signOut } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleSignOut = async () => {
    await signOut();
    navigate('/sign-in');
  };

  const navItems = [
    { path: '/manager/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/manager/jobs', label: 'Jobs', icon: Briefcase },
    { path: '/manager/customers', label: 'Customers', icon: Users },
    { path: '/manager/sites', label: 'Sites', icon: Building2 },
    { path: '/manager/pricing', label: 'Pricing', icon: DollarSign },
    { path: '/manager/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="relative isolate flex min-h-screen overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          backgroundColor: '#050505',
          backgroundImage:
            'radial-gradient(ellipse 65% 90% at 12% -10%, rgba(255,255,255,0.11), transparent 62%), radial-gradient(ellipse 45% 65% at 88% -20%, rgba(120,120,120,0.08), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-80"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, rgba(250,250,250,0.08) 0.65px, transparent 1px), radial-gradient(circle at 75% 75%, rgba(250,250,250,0.08) 0.65px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />

      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? '5rem' : '16rem' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        onMouseEnter={() => setIsCollapsed(false)}
        onMouseLeave={() => setIsCollapsed(true)}
        className="fixed left-0 top-0 flex h-screen flex-col border-r border-white/12 bg-white/5 backdrop-blur-xl"
      >
        <div className="border-b border-white/12 px-4 py-4">
          <motion.div
            initial={false}
            animate={{
              width: isCollapsed ? '2.5rem' : '100%',
              maxWidth: isCollapsed ? '2.5rem' : '200px'
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mx-auto overflow-hidden"
          >
            <img
              src={logoImage}
              alt="Sparkles Commercial Cleaning"
              className="w-full h-auto object-contain"
            />
          </motion.div>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-2 text-center text-xs text-white/60 truncate overflow-hidden"
              >
                {systemUser?.full_name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <CollapsibleNav items={navItems} isCollapsed={isCollapsed} />

        <div className="border-t border-white/12 p-4">
          <button
            onClick={handleSignOut}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  Sign Out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      <motion.main
        initial={false}
        animate={{ marginLeft: isCollapsed ? '5rem' : '16rem' }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
    </div>
  );
};
