import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  NEWS_API_KEY,
  AI_API_KEY,
  AI_MODEL,
} from '@env';

const ENV = {
  SUPABASE_URL: SUPABASE_URL || 'https://your-project.supabase.co',
  SUPABASE_ANON_KEY: SUPABASE_ANON_KEY || '',
  NEWS_API_KEY: NEWS_API_KEY || '',
  AI_API_KEY: AI_API_KEY || '',
  AI_MODEL: AI_MODEL || 'gemini-2.0-flash',
};

export default ENV;
