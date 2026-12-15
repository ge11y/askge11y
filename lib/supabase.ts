import { createClient } from '@supabase/supabase-js'

// SUPABASE_DB_SCHEMA lets the app live in its own Postgres schema inside a shared
// Supabase project (e.g. "askge11y" in REA1YZE). Unset = "public", the original behavior.
export function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { db: { schema: process.env.SUPABASE_DB_SCHEMA || 'public' } }
  )
}
