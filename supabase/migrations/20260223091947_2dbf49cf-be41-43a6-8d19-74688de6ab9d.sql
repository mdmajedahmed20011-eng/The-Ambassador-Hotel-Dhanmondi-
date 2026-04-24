
-- Drop the restrictive admin insert policy that blocks anon/public inserts
DROP POLICY IF EXISTS "Admins can insert bookings" ON public.bookings;
