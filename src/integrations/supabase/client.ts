import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://ebfdlynyfkbzbgqjjxrw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImViZmRseW55ZmtiemJncWpqeHJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTUyMDMsImV4cCI6MjA3MDY3MTIwM30.T5_QXEzd8O3MPzhYVT3ZucoYBSm7xVoYu0de1iLWQJQ";

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});