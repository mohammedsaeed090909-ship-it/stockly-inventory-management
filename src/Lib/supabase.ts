import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
console.log('Supabase URL:', url);
console.log('Supabase Key exists:', Boolean(key));if (!url || !key) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(url, key);