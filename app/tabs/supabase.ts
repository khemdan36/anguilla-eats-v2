import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://puyctjyufbdytmmzfjem.supabase.co';
const supabaseAnonKey =  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1eWN0anl1ZmJkeXRtbXpmamVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDUwMzcsImV4cCI6MjA5NjUyMTAzN30.-VWl3qLLL1mqVEQfPE9xTHlTfHUVaHTf6o815OkOTX0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);