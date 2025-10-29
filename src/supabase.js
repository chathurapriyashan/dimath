
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://rfstcrsvxzynqvascwzi.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmc3RjcnN2eHp5bnF2YXNjd3ppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3MTUwMTIsImV4cCI6MjA3NzI5MTAxMn0.4Y3WNPFedXoNr1Sbi46gCc4K6uHG2latraXW8yI7JnQ";
const supabase = createClient(supabaseUrl, supabaseKey)



export default supabase;