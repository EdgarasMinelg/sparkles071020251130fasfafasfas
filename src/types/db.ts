export type JobView = {
  id: string;
  job_number: string | null;
  customer_name: string;
  site_name: string;
  plot_number: string | null;
  clean_type: string;
  scheduled_date: string;
  status: 'planned' | 'allocated' | 'in_progress' | 'completed' | 'review' | 'ready_to_invoice' | 'invoiced';
  assigned_to: string | null;
  price: number;
  additional_items: string[];
  requires_review: boolean;
  photos_uploaded: boolean;
  signed_off: boolean;
  created_at: string;
  updated_at: string;
};

export type JobsDashboardSummary = {
  planned_count: number;
  allocated_count: number;
  in_progress_count: number;
  completed_count: number;
  ready_to_invoice_count: number;
  invoiced_count: number;
};
