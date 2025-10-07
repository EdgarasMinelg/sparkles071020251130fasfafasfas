import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { JobView } from '../../types/db';
import { ArrowLeft, Calendar, MapPin, DollarSign, User, Camera, CheckCircle } from 'lucide-react';

export const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<JobView | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchJob();
    }
  }, [id]);

  const fetchJob = async () => {
    try {
      const { data, error } = await supabase
        .from('jobs_view')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      setJob(data as JobView);
    } catch (error) {
      console.error('Error fetching job:', error);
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
          <p className="mt-4 text-sm text-white/60">Loading job...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-white/60">Job not found</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 rounded-lg border border-white/20 bg-white/10 px-6 py-2 text-sm transition hover:bg-white/15"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="rounded-2xl border border-white/12 bg-white/5 p-8 backdrop-blur-xl">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-semibold">{job.job_number}</h1>
              <p className="mt-2 text-white/60">{job.clean_type}</p>
            </div>
            <span
              className={`rounded-full border px-4 py-2 text-sm uppercase tracking-wider ${getStatusColor(
                job.status
              )}`}
            >
              {job.status.replace('_', ' ')}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-white/60" />
                <div>
                  <p className="text-sm text-white/60">Location</p>
                  <p className="mt-1 font-medium">
                    {job.customer_name} - {job.site_name}
                  </p>
                  {job.plot_number && <p className="text-sm text-white/60">Plot {job.plot_number}</p>}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-1 h-5 w-5 text-white/60" />
                <div>
                  <p className="text-sm text-white/60">Scheduled Date</p>
                  <p className="mt-1 font-medium">
                    {new Date(job.scheduled_date).toLocaleDateString('en-GB', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DollarSign className="mt-1 h-5 w-5 text-white/60" />
                <div>
                  <p className="text-sm text-white/60">Price</p>
                  <p className="mt-1 text-xl font-semibold">£{job.price.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-white/12 bg-white/5 p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-white/80">
                  <Camera className="h-4 w-4" />
                  Photos
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  {job.photos_uploaded ? (
                    <CheckCircle className="h-4 w-4 text-green-400" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-white/20" />
                  )}
                  <span className={job.photos_uploaded ? 'text-green-400' : 'text-white/60'}>
                    {job.photos_uploaded ? 'Uploaded' : 'Not uploaded'}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-white/12 bg-white/5 p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-medium text-white/80">
                  <CheckCircle className="h-4 w-4" />
                  Sign-off
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  {job.signed_off ? (
                    <CheckCircle className="h-4 w-4 text-green-400" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-white/20" />
                  )}
                  <span className={job.signed_off ? 'text-green-400' : 'text-white/60'}>
                    {job.signed_off ? 'Signed off' : 'Pending'}
                  </span>
                </div>
              </div>

              {job.requires_review && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
                  <p className="text-sm text-red-400">This job requires review</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-medium transition hover:bg-white/15">
              Upload Photos
            </button>
            <button className="rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-medium transition hover:bg-white/15">
              Mark Complete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
