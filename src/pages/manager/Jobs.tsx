import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { JobView } from '../../types/db';
import { Search, Plus, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Jobs: React.FC = () => {
  const [jobs, setJobs] = useState<JobView[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('jobs_view')
        .select('*')
        .order('scheduled_date', { ascending: false });

      if (error) throw error;
      setJobs((data as JobView[]) ?? []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.job_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.site_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'completed':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'ready_to_invoice':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          <p className="mt-4 text-sm text-white/60">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Jobs</h1>
            <p className="mt-2 text-white/60">Manage all cleaning jobs</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-medium transition hover:bg-white/15">
            <Plus className="h-5 w-5" />
            New Job
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search by job number, customer, or site..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-white/12 bg-white/5 py-3 pl-12 pr-4 text-white placeholder-white/40 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30"
          />
        </div>

        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-white/12 bg-white/5 p-12 text-center backdrop-blur-xl">
              <p className="text-white/60">No jobs found</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <Link
                key={job.id}
                to={`/manager/jobs/${job.id}`}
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
                      {job.requires_review && (
                        <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs uppercase tracking-wider text-red-400">
                          Review
                        </span>
                      )}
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
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-white/60">Type: {job.clean_type}</span>
                      <span className="text-white">£{job.price.toFixed(2)}</span>
                    </div>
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
