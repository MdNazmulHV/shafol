-- ============================================================================
-- Unseen Japan — SAMPLE seed data. DELETE THESE ROWS before going live.
-- ============================================================================
-- Run after schema.sql if you want the leaderboard and trips list to have
-- something in them while developing. Every row is clearly marked as a
-- sample. To remove them all:
--
--   delete from quiz_scores where name like 'Sample%';
--   delete from trips       where title like 'Sample%';
--
-- Safe to run more than once (fixed ids + on conflict do nothing).
-- ============================================================================

insert into quiz_scores (id, name, score, total, game) values
  ('11111111-1111-4111-8111-111111111111', 'Sample — delete me (Aiko)', 9, 10, 'prefectures'),
  ('22222222-2222-4222-8222-222222222222', 'Sample — delete me (Ren)',  7, 10, 'prefectures'),
  ('33333333-3333-4333-8333-333333333333', 'Sample — delete me (Mio)',  8, 10, 'food')
on conflict (id) do nothing;

insert into trips (id, title, days, travellers, stops, budget_yen, plan) values
  (
    '44444444-4444-4444-8444-444444444444',
    'Sample trip — delete me: Golden Route in a week',
    7,
    2,
    array['Tokyo', 'Hakone', 'Kyoto', 'Osaka'],
    280000,
    '{"note": "Sample seed data — delete before launch.", "days": []}'::jsonb
  )
on conflict (id) do nothing;
