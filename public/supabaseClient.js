import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

export const supabaseClient = createClient(
    "https://nfxfwpejiitonivzgjhu.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5meGZ3cGVqaWl0b25pdnpnamh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5MjI5NDQsImV4cCI6MjA4NDQ5ODk0NH0.ahSsOr8fNG0EVLcZbw9KSZ1AEyY-Bw_JReXkOicXXeA"
);
