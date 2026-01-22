import { supabaseClient } from "../supabaseClient.js";

console.log("Force-Render Gallery: Script loaded.");

async function forceRenderGallery() {
    console.log("Force-Render Gallery: Starting fetch...");
    const galleryGrid = document.getElementById("gallery-grid");

    if (!galleryGrid) {
        console.error("Force-Render Gallery: #gallery-grid not found!");
        return;
    }

    try {
        // Fetch approved images from 'gallery' table
        const { data, error } = await supabaseClient
            .from("gallery")
            .select("*")
            .eq("status", "approved")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Force-Render Gallery: Error fetching data:", error);
            return;
        }

        console.log(`Force-Render Gallery: Found ${data ? data.length : 0} approved images.`);

        if (!data || data.length === 0) {
            console.log("Force-Render Gallery: No approved images to display.");
            // Optional: Update UI to show empty state if currently showing loading
            if (galleryGrid.innerHTML.includes("Loading memories")) {
                galleryGrid.innerHTML = '<div class="loading-state">No shared memories yet. Be the first to upload!</div>';
            }
            return;
        }

        // Force Clear specific container to remove loading states or half-rendered content
        galleryGrid.innerHTML = "";

        // Iterate and Render
        data.forEach(item => {
            if (!item.image_url) {
                console.warn("Force-Render Gallery: Scaling item due to missing URL:", item);
                return;
            }

            const itemDiv = document.createElement("div");
            itemDiv.className = "gallery-item";

            // Image
            const img = document.createElement("img");
            img.src = item.image_url;
            img.loading = "lazy";
            img.alt = item.caption || "Dhruva Memory";

            // Hover Overlay Info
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

            galleryGrid.appendChild(itemDiv);
        });

        console.log("Force-Render Gallery: Successfully rendered images.");

    } catch (err) {
        console.error("Force-Render Gallery: Unexpected exception:", err);
    }
}

// Execute logic
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", forceRenderGallery);
} else {
    forceRenderGallery();
}
