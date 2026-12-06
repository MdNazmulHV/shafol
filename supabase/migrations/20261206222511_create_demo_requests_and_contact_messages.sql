/*
# Create demo_requests and contact_messages tables

1. New Tables
- `demo_requests`: stores free demo requests submitted from the /free-demo page.
  - `id` (uuid, primary key)
  - `shop_name` (text) — name of the shop
  - `owner_name` (text) — name of the shop owner
  - `phone` (text) — contact phone number
  - `shop_type` (text) — category of shop (fashion, pharmacy, bakery, etc.)
  - `products` (text) — description of what the shop sells
  - `status` (text, default 'new') — workflow status of the request
  - `created_at` (timestamptz, default now())
- `contact_messages`: stores messages sent from the /contact page.
  - `id` (uuid, primary key)
  - `name` (text) — sender name
  - `phone` (text) — sender phone number
  - `message` (text) — message body
  - `status` (text, default 'new') — workflow status of the message
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on both tables.
- This is a public, no-auth marketing site: visitors (anon role) submit forms, never read back.
- Grant INSERT only (no SELECT/UPDATE/DELETE) to anon and authenticated so submissions are write-only.
- Add INSERT-only policies scoped TO anon, authenticated.
- service_role gets full access for the owner's internal tooling.
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_name text NOT NULL,
  owner_name text NOT NULL,
  phone text NOT NULL,
  shop_type text NOT NULL,
  products text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON demo_requests TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_demo_requests" ON demo_requests;
CREATE POLICY "anon_insert_demo_requests"
ON demo_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
