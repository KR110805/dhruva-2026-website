const { createClient } = require('@supabase/supabase-js');

// --- CONFIGURATION ---
const SUPABASE_URL = "https://nfxfwpejiitonivzgjhu.supabase.co";
// Anon key from js/supabaseClient.js
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5meGZ3cGVqaWl0b25pdnpnamh1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5MjI5NDQsImV4cCI6MjA4NDQ5ODk0NH0.ahSsOr8fNG0EVLcZbw9KSZ1AEyY-Bw_JReXkOicXXeA";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// --- INSTRUCTIONS ---
// 1. Get the list of File IDs from your Google Drive folder.
// 2. Paste them into the array below.
// 3. Set the target YEAR.
// 4. Run: node scripts/ingest_ids.js

const YEAR = '2025';

const FILE_IDS = [
    // Example: '1C2olbM63DLE_QjxozwiVpr329LsQ9vqq' (This is a folder ID, put FILE IDs here)
    // '12345abcdef',
    // '67890ghijkl',
];

async function ingest() {
    if (FILE_IDS.length === 0) {
        console.log("Please populate the FILE_IDS array in scripts/ingest_ids.js first.");
        return;
    }

    console.log(`Preparing to ingest ${FILE_IDS.length} images for year ${YEAR}...`);

    const rows = FILE_IDS.map(id => ({
        year: YEAR,
        image_url: `https://drive.google.com/uc?id=${id}`,
        source: 'drive'
    }));

    const { data, error } = await supabase
        .from('previous_gallery')
        .insert(rows)
        .select();

    if (error) {
        console.error("Error inserting data:", error);
    } else {
        console.log("Success! Inserted rows:", data.length);
        console.log("Sample:", data[0]);
    }
}

ingest();
