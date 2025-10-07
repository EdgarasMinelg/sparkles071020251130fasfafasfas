import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { JobsDashboardSummary } from '../../types/db';
import { Briefcase, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface DashboardStats {
  total_jobs: number;
  planned_jobs: number;
  allocated_jobs: number;
  in_progress_jobs: number;
  completed_jobs: number;
  ready_to_invoice: number;
  invoiced_jobs: number;
}

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    total_jobs: 0,
    planned_jobs: 0,
    allocated_jobs: 0,
    in_progress_jobs: 0,
    completed_jobs: 0,
    ready_to_invoice: 0,
    invoiced_jobs: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data, error } = await supabase
        .from('jobs_dashboard_summary')
        .select('*')
        .single();

      if (error) throw error;
      const summary = data as JobsDashboardSummary;

      const stats: DashboardStats = {
        total_jobs: summary.planned_count + summary.allocated_count + summary.in_progress_count + summary.completed_count + summary.ready_to_invoice_count + summary.invoiced_count,
        planned_jobs: summary.planned_count,
        allocated_jobs: summary.allocated_count,
        in_progress_jobs: summary.in_progress_count,
        completed_jobs: summary.completed_count,
        ready_to_invoice: summary.ready_to_invoice_count,
        invoiced_jobs: summary.invoiced_count,
      };

      setStats(stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Jobs', value: stats.total_jobs, icon: Briefcase, color: 'white' },
    { label: 'Planned', value: stats.planned_jobs, icon: Clock, color: 'yellow' },
    { label: 'Allocated', value: stats.allocated_jobs, icon: Clock, color: 'yellow' },
    { label: 'In Progress', value: stats.in_progress_jobs, icon: Clock, color: 'blue' },
    { label: 'Completed', value: stats.completed_jobs, icon: CheckCircle, color: 'green' },
    { label: 'Ready to Invoice', value: stats.ready_to_invoice, icon: CheckCircle, color: 'green' },
    { label: 'Invoiced', value: stats.invoiced_jobs, icon: CheckCircle, color: 'green' },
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
          <p className="mt-2 text-white/60">Overview of your cleaning operations</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

        <div className="rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <p className="mt-2 text-sm text-white/60">Job activity updates will appear here</p>
        </div>
      </div>
    </div>
  );
};
