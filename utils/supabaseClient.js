import { createClient } from '@supabase/supabase-js';

// Base de datos activa verificada con 30 pacientes y 83 sesiones clínicas
const ACTIVE_SUPABASE_URL = 'https://hnbxhuqficktoaivrrqj.supabase.co';
const ACTIVE_SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuYnhodXFmaWNrdG9haXZycnFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcxNTk4NDQsImV4cCI6MjA4MjczNTg0NH0.Q1fHRK4uqxrL5fxiuqS076DRq0xH5UoSnzOcCSzn4Qs';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const rawKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Auto-fallback resiliente: si la variable de entorno apunta al proyecto inactivo (viqtdxvoryovilzsfhwu) o está vacía, usar la base activa
const supabaseUrl = (!rawUrl || rawUrl.includes('viqtdxvoryovilzsfhwu') || rawUrl.includes('placeholder'))
  ? ACTIVE_SUPABASE_URL
  : rawUrl;

const supabaseAnonKey = (!rawKey || rawKey.includes('ZPyzo2vYCjo1Wozy0s3eVkyS4zmeLH3m7zVo4NiSHJ0') || rawKey.includes('placeholder'))
  ? ACTIVE_SUPABASE_KEY
  : rawKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
