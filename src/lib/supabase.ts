import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

// Server-side client uses the secret key (no browser exposure)
export function createServerClient() {
  const key = process.env.SUPABASE_SECRET_KEY!;
  return createClient(supabaseUrl, key);
}

// Client-side client uses the publishable key (safe for browser)
export const supabase = createClient(
  supabaseUrl,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
