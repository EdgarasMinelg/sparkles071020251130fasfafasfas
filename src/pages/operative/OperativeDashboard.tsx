import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Briefcase, CheckCircle, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface OperativeStats {
  today_jobs: number;
  this_week_jobs: number;
  completed_this_week: number;
}

export const OperativeDashboard: React.FC = () => {
  const [stats, setStats] = useState<OperativeStats>({
    today_jobs: 0,
    this_week_jobs: 0,
    completed_this_week: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());

      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 7);

      const { data: todayJobs, error: todayError } = await supabase
        .from('my_jobs_view')
        .select('id', { count: 'exact', head: true })
        .gte('scheduled_date', today.toISOString())
        .lt('scheduled_date', new Date(today.getTime() + 24 * 60 * 60 * 1000).toISOString());

      const { data: weekJobs, error: weekError } = await supabase
        .from('my_jobs_view')
        .select('id', { count: 'exact', head: true })
        .gte('scheduled_date', startOfWeek.toISOString())
        .lt('scheduled_date', endOfWeek.toISOString());

      const { data: completedJobs, error: completedError } = await supabase
        .from('my_jobs_view')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'completed')
        .gte('scheduled_date', startOfWeek.toISOString())
        .lt('scheduled_date', endOfWeek.toISOString());

      if (todayError) throw todayError;
      if (weekError) throw weekError;
      if (completedError) throw completedError;

      setStats({
        today_jobs: todayJobs?.length ?? 0,
        this_week_jobs: weekJobs?.length ?? 0,
        completed_this_week: completedJobs?.length ?? 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Today\'s Jobs', value: stats.today_jobs, icon: Calendar, color: 'blue' },
    { label: 'This Week', value: stats.this_week_jobs, icon: Briefcase, color: 'white' },
    { label: 'Completed This Week', value: stats.completed_this_week, icon: CheckCircle, color: 'green' },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          <p className="mt-4 text-sm text-white/60">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-white/60">Your job overview</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-xl transition hover:border-white/20"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-white/60">{card.label}</p>
                    <p className="mt-2 text-4xl font-semibold">{card.value}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full border border-white/10 opacity-50 transition duration-500 group-hover:scale-110" />
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-xl font-semibold">Quick Actions</h2>
          <p className="mt-2 text-sm text-white/60 mb-6">Access your pending jobs</p>
          <Link
            to="/operative/jobs"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-medium transition hover:bg-white/15"
          >
            <Briefcase className="h-5 w-5" />
            View My Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};
