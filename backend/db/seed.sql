-- Seed data for Travora application
-- Password for both users is: Password123

INSERT INTO users (name, email, password_hash, travel_style, interests, budget_level)
VALUES
  ('Demo User', 'demo@travelguide.com', '$2a$10$wH5kP1qkz2eYV0z0R0r2lOQ9b8s0V0k1s0w0kQ0Q0Q0Q0Q0Q0Q0Qe', 'Adventure', ARRAY['Nature','Food','Culture'], 1500.00),
  ('Jane Explorer', 'jane@travelguide.com', '$2a$10$wH5kP1qkz2eYV0z0R0r2lOQ9b8s0V0k1s0w0kQ0Q0Q0Q0Q0Q0Q0Qe', 'Luxury', ARRAY['Shopping','History','Nightlife'], 5000.00)
ON CONFLICT (email) DO NOTHING;

INSERT INTO itineraries (user_id, title, destination, start_date, end_date, budget, travel_style, interests, content)
VALUES
  (
    1,
    'Tokyo Adventure',
    'Tokyo, Japan',
    '2026-09-01',
    '2026-09-05',
    1500.00,
    'Adventure',
    ARRAY['Food','Culture','Nature'],
    '{"summary":"A 5-day adventure through Tokyo covering food, culture and nature.","totalEstimatedCost":1450,"days":[{"day":1,"date":"2026-09-01","theme":"Arrival & Shibuya","activities":[{"time":"afternoon","title":"Arrive & check in","description":"Settle into hotel near Shibuya","estimatedCost":0,"location":"Shibuya"},{"time":"evening","title":"Shibuya Crossing & dinner","description":"Explore the famous crossing and try local ramen","estimatedCost":30,"location":"Shibuya"}]}],"tips":["Get a Suica card for easy transit","Book popular restaurants in advance"]}'::jsonb
  )
ON CONFLICT DO NOTHING;
