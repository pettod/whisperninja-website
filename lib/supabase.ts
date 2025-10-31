import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Database schema SQL (run this in your Supabase SQL editor)
export const createTablesSQL = `
-- Create licenses table
CREATE TABLE IF NOT EXISTS licenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  transaction_id TEXT UNIQUE NOT NULL,
  customer_email TEXT NOT NULL,
  product_id TEXT NOT NULL,
  license_key TEXT UNIQUE NOT NULL,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_license_key ON licenses(license_key);
CREATE INDEX IF NOT EXISTS idx_customer_email ON licenses(customer_email);
CREATE INDEX IF NOT EXISTS idx_transaction_id ON licenses(transaction_id);

-- Enable Row Level Security (RLS)
ALTER TABLE licenses ENABLE ROW LEVEL SECURITY;

-- Create policy to allow service role full access (for API routes)
-- Note: Service role bypasses RLS, but this is for completeness
CREATE POLICY "Service role can manage licenses"
  ON licenses FOR ALL
  USING (true)
  WITH CHECK (true);
`

