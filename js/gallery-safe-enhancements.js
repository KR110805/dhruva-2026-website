import { supabaseClient } from "../supabaseClient.js";

console.log("Safe Mode Enhancements: Script loaded.");

const REFRESH_INTERVAL_MS = 30000; // 30 seconds
let lastDataHash = ""; // To track changes and prevent re-renders

// Safe Mode Initialization
function initSafeMode() {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startEnhancements);
    } else {
        startEnhancements();
    }
}

function startEnhancements() {
    console.log("Safe Mode: Initializing...");

    // 1. Create Loading Indicator
    const loader = createLoadingIndicator();

    // 2. Start Auto-Refresh Loop
    // First run after interval to avoid conflict with initial load
    setInterval(() => {
        fetchAndRenderSafe(loader);
    }, REFRESH_INTERVAL_MS);

    console.log(`Safe Mode: Auto-refresh scheduled every ${REFRESH_INTERVAL_MS / 1000}s.`);
}

function createLoadingIndicator() {
    const existing = document.getElementById("safe-mode-loader");
    if (existing) return existing;

    const loader = document.createElement("div");
    loader.id = "safe-mode-loader";
    loader.textContent = "Refreshing Gallery...";
    loader.style.cssText = `
        position: fixed;
        top: 80px; /* Below navbar */
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: var(--accent-red, #e50914);
        padding: 8px 16px;
        border-radius: 4px;
        font-family: sans-serif;
        font-size: 12px;
        z-index: 9999;
        display: none;
        pointer-events: none;
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(4px);
    `;
    document.body.appendChild(loader);
    return loader;
}

async function fetchAndRenderSafe(loader) {
    console.log("Safe Mode: Starting auto-refresh cycle...");
    const galleryGrid = document.getElementById("gallery-grid");

    if (!galleryGrid) {
        console.warn("Safe Mode: Gallery grid not found. Skipping.");
        return;
    }

    // Show Loader
    if (loader) loader.style.display = "block";

    try {
        const { data, error } = await supabaseClient
            .from("gallery")
            .select("*")
            .eq("status", "approved")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Safe Mode: Fetch error:", error);
            if (loader) loader.style.display = "none";
            return;
        }

        const currentDataHash = JSON.stringify(data);
        if (currentDataHash === lastDataHash) {
            console.log("Safe Mode: Data unchanged, skipping render.");
            if (loader) loader.style.display = "none";
            return;
        }

        // Update hash
        lastDataHash = currentDataHash;

        if (!data || data.length === 0) {
            console.log("Safe Mode: No approved images found.");
            if (galleryGrid.innerHTML.includes("Loading")) {
                galleryGrid.innerHTML = '<div class="loading-state">No shared memories yet.</div>';
            }
        } else {
            // Create Fragment
            const fragment = document.createDocumentFragment();

            data.forEach(item => {
                if (!item.image_url) return;

                const itemDiv = document.createElement("div");
                itemDiv.className = "gallery-item";

                // Image
                const img = document.createElement("img");
                img.src = item.image_url;
                img.loading = "lazy";
                img.alt = item.caption || "Dhruva Memory";

                // Info
                const infoDiv = document.createElement("div");
                infoDiv.className = "photo-info";

                const h4 = document.createElement("h4");
                h4.textContent = item.user_name || "Community";

                const p = document.createElement("p");
                p.textContent = item.caption || "";

                infoDiv.appendChild(h4);
                infoDiv.appendChild(p);

                itemDiv.appendChild(img);
                itemDiv.appendChild(infoDiv);

                fragment.appendChild(itemDiv);
            });

            // Swap content
            galleryGrid.innerHTML = "";
            galleryGrid.appendChild(fragment);

            console.log(`Safe Mode: Refreshed ${data.length} images.`);
        }

    } catch (err) {
        console.error("Safe Mode: Unexpected error:", err);
    } finally {
        // Hide Loader
        if (loader) {
            setTimeout(() => {
                loader.style.display = "none";
            }, 500); // Small delay for visibility
        }
    }
}

initSafeMode();
