import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lwpfukvoovzvjhnyiobx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3cGZ1a3Zvb3Z6dmpobnlpb2J4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxMzY2NTMsImV4cCI6MjA2OTcxMjY1M30.I47OApg69i-puFvQSIMqGI0vutXnpLr4XrnMSvnZJms'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
