import { createClient }
from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabase =
createClient(
"https://mpsltocppjctgnwfwgwh.supabase.co",
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wc2x0b2NwcGpjdGdud2Z3Z3doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NDc1NTMsImV4cCI6MjA5NzEyMzU1M30.RzQUfV3KuhfPXa4NvB5jpVOmbBc6fbwbIzSlhvERhcc"
);