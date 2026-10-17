CREATE TABLE public.reservation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id text NOT NULL,
  guest_name text NOT NULL,
  email text NOT NULL,
  phone text,
  visit_date date NOT NULL,
  visit_time text NOT NULL,
  guests int NOT NULL,
  special_requests text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.reservation_requests TO service_role;
ALTER TABLE public.reservation_requests ENABLE ROW LEVEL SECURITY;