-- Create proxies table to store user-created proxies
-- Using public schema explicitly for clarity
CREATE TABLE IF NOT EXISTS public.proxies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  listenport INTEGER NOT NULL,
  ip TEXT NOT NULL,
  port INTEGER NOT NULL,
  proxyprotocol BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT unique_user_proxy_name UNIQUE(user_id, name)
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_proxies_user_id ON public.proxies(user_id);
CREATE INDEX IF NOT EXISTS idx_proxies_name ON public.proxies(name);

-- Enable Row Level Security
ALTER TABLE public.proxies ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (idempotent)
DROP POLICY IF EXISTS "Users can view their own proxies" ON public.proxies;
DROP POLICY IF EXISTS "Users can insert their own proxies" ON public.proxies;
DROP POLICY IF EXISTS "Users can update their own proxies" ON public.proxies;
DROP POLICY IF EXISTS "Users can delete their own proxies" ON public.proxies;

-- Create policy: Users can only see their own proxies
CREATE POLICY "Users can view their own proxies"
  ON public.proxies FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: Users can insert their own proxies
CREATE POLICY "Users can insert their own proxies"
  ON public.proxies FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can update their own proxies
CREATE POLICY "Users can update their own proxies"
  ON public.proxies FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can delete their own proxies
CREATE POLICY "Users can delete their own proxies"
  ON public.proxies FOR DELETE
  USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp (in public schema)
CREATE OR REPLACE FUNCTION public.update_proxies_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if it exists, then create it
DROP TRIGGER IF EXISTS update_proxies_updated_at ON public.proxies;
CREATE TRIGGER update_proxies_updated_at
  BEFORE UPDATE ON public.proxies
  FOR EACH ROW
  EXECUTE FUNCTION public.update_proxies_updated_at();

-- Grant necessary permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON public.proxies TO authenticated;
GRANT USAGE ON SCHEMA public TO authenticated;

