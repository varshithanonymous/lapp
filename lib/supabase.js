import { createClient } from '@supabase/supabase-js';

// FIXED: Proper environment variable handling
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase environment variables missing!');
  console.error('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? '✓ Set' : '✗ Missing');
  console.error('NEXT_PUBLIC_SUPABASE_ANON_KEY:', supabaseAnonKey ? '✓ Set' : '✗ Missing');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitForm(formData) {
  if (!supabase) {
    throw new Error('Supabase client not initialized. Check environment variables.');
  }

  const { data, error } = await supabase
    .from('form_submissions')
    .insert([{
      website_name: process.env.NEXT_PUBLIC_WEBSITE_NAME || 'Website',
      name: formData.name,
      email: formData.email,
      phone: formData.phone || null,
      subject: formData.subject || null,
      message: formData.message,
      form_type: 'contact',
      metadata: {},
      ip_address: null,
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null
    }]);
  
  if (error) {
    console.error('Supabase error:', error);
    throw error;
  }
  
  return data;
}
