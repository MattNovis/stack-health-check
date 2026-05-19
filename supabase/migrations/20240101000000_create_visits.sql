CREATE TABLE visits (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  visited_at timestamptz DEFAULT now(),
  user_agent text
);
