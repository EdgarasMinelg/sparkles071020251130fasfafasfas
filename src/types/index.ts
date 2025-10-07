export type UserRole = 'admin' | 'manager' | 'operative';

export interface SystemUser {
  id: string;
  email: string;
  display_name: string;
  role: UserRole;
  is_active: boolean;
  default_van_id?: string;
  created_at: string;
}

export interface Job {
  id: string;
  job_number: string;
  customer_name: string;
  site_name: string;
  plot_number?: string;
  clean_type: string;
  scheduled_date: string;
  status: 'pending' | 'in_progress' | 'completed' | 'ready_to_invoice';
  assigned_to?: string;
  price: number;
  additional_items?: string[];
  requires_review: boolean;
  photos_uploaded: boolean;
  signed_off: boolean;
  created_at: string;
  updated_at: string;
}
