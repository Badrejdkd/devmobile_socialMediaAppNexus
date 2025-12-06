import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://imhyywfrsmlaodihrcob.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltaHl5d2Zyc21sYW9kaWhyY29iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzNzE2MDEsImV4cCI6MjA3OTk0NzYwMX0.eG_02fmUiKgSTHm1sJHSrD53b2kW80Ko2ywX0NBuM0E'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)