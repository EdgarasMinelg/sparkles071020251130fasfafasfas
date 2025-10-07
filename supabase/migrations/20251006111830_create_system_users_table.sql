/*
  # Create system_users table for authentication

  1. New Tables
    - `system_users`
      - `id` (uuid, primary key) - references auth.users
      - `email` (text, unique, not null)
      - `display_name` (text, not null)
      - `role` (text, not null) - 'admin', 'manager', or 'operative'
      - `is_active` (boolean, default true)
      - `default_van_id` (uuid, nullable)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `system_users` table
    - Add policy for authenticated users to read their own data
    - Add policy for admins and managers to read all active users
    - Add policy for users to update their own profile (limited fields)
    - Add policy for admins to manage all users

  3. Important Notes
    - This table is separate from auth.users to avoid RLS recursion
    - Users must exist in both auth.users and system_users to access the app
    - The frontend reads from system_users, never from auth.users
*/

CREATE TABLE IF NOT EXISTS system_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  display_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin', 'manager', 'operative')),
  is_active boolean DEFAULT true NOT NULL,
  default_van_id uuid,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE system_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON system_users
  FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Admins can read all users"
  ON system_users
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM system_users su
      WHERE su.id = auth.uid() 
      AND su.role = 'admin'
      AND su.is_active = true
    )
  );

CREATE POLICY "Managers can read all users"
  ON system_users
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM system_users su
      WHERE su.id = auth.uid() 
      AND su.role = 'manager'
      AND su.is_active = true
    )
  );

CREATE POLICY "Users can update own profile"
  ON system_users
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid() 
    AND role = (SELECT role FROM system_users WHERE id = auth.uid())
    AND is_active = (SELECT is_active FROM system_users WHERE id = auth.uid())
  );

CREATE POLICY "Admins can manage all users"
  ON system_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM system_users su
      WHERE su.id = auth.uid() 
      AND su.role = 'admin'
      AND su.is_active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM system_users su
      WHERE su.id = auth.uid() 
      AND su.role = 'admin'
      AND su.is_active = true
    )
  );

CREATE INDEX IF NOT EXISTS idx_system_users_email ON system_users(email);
CREATE INDEX IF NOT EXISTS idx_system_users_role ON system_users(role);
CREATE INDEX IF NOT EXISTS idx_system_users_is_active ON system_users(is_active);
