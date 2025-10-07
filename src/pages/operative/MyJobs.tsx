import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { JobView } from '../../types/db';
import { Calendar, MapPin, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MyJobs: React.FC = () => {
  const { systemUser } = useAuth();
  const [jobs, setJobs] = useState<JobView[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (systemUser) {
      fetchMyJobs();
    }
  }, [systemUser]);

  const fetchMyJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('my_jobs_view')
        .select('*')
        .order('scheduled_date', { ascending: true });

      if (error) throw error;
      setJobs((data as JobView[]) ?? []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'completed':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          <p className="mt-4 text-sm text-white/60">Loading your jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">My Jobs</h1>
          <p className="mt-2 text-white/60">Your assigned cleaning jobs</p>
        </div>

        <div className="space-y-4">
          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-white/12 bg-white/5 p-12 text-center backdrop-blur-xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5">
                <ClipboardList className="h-8 w-8 text-white/60" />
              </div>
              <p className="mt-4 text-white/60">No jobs assigned to you</p>
            </div>
          ) : (
            jobs.map((job) => (
              <Link
                key={job.id}
                to={`/operative/jobs/${job.id}`}
                className="group block rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-xl transition hover:border-white/20"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-4">
                      <h3 className="text-xl font-semibold">{job.job_number}</h3>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${getStatusColor(
                          job.status
                        )}`}
                      >
                        {job.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-white/60">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {job.customer_name} - {job.site_name}
                        {job.plot_number && ` (Plot ${job.plot_number})`}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {new Date(job.scheduled_date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-sm text-white/60">Type: {job.clean_type}</div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
