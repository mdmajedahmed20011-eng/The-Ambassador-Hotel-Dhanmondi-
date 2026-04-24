ALTER TABLE public.rooms 
  ADD COLUMN IF NOT EXISTS type_en text DEFAULT '',
  ADD COLUMN IF NOT EXISTS type_bn text DEFAULT '',
  ADD COLUMN IF NOT EXISTS capacity integer DEFAULT 2,
  ADD COLUMN IF NOT EXISTS beds integer DEFAULT 1,
  ADD COLUMN IF NOT EXISTS price_max integer,
  ADD COLUMN IF NOT EXISTS rating numeric(2,1) DEFAULT 4.5,
  ADD COLUMN IF NOT EXISTS review_count integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS features_bn text[] DEFAULT '{}'::text[];