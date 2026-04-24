
DROP POLICY IF EXISTS "Public can view content" ON public.site_content;
CREATE POLICY "Public can view content" ON public.site_content FOR SELECT USING (true);
