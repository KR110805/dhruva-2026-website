import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", () => {
    loadPreviousGallery();
    loadCommunityGallery();
});

// Function to load the "Event Moments" (Previous Year)
async function loadPreviousGallery() {
    const gallery = document.getElementById("previous-gallery");
    if (!gallery) return;

    try {
        const { data, error } = await supabaseClient
            .from("previous_gallery")
            .select("*")
            .eq("year", "2025");

        if (error) {
            console.error("Error loading previous gallery:", error);
            return;
        }

        gallery.innerHTML = "";

        if (data && data.length > 0) {
            data.forEach(item => {
                // Container Card
                const card = document.createElement("div");
                card.className = "gallery-card"; // Keeping existing class for previous gallery

                // Image
                const img = document.createElement("img");
                img.src = item.image_url;
                img.loading = "lazy";

                // Overlay
                const overlay = document.createElement("div");
                overlay.className = "gallery-overlay";

                const textContainer = document.createElement("div");
                textContainer.className = "gallery-text";

                const title = document.createElement("h3");
                title.textContent = "DHRUVA 2025";

                const subtitle = document.createElement("p");
                subtitle.textContent = "Previous Year Memories";

                textContainer.appendChild(title);
                textContainer.appendChild(subtitle);
                overlay.appendChild(textContainer);

                card.appendChild(img);
                card.appendChild(overlay);

                gallery.appendChild(card);
            });
        }
    } catch (err) {
        console.error("Unexpected error in previous gallery:", err);
    }
}

// Function to load the "Community Captures" (Current Year Uploads)
async function loadCommunityGallery() {
    const galleryGrid = document.getElementById("gallery-grid");
    if (!galleryGrid) return;

    try {
        // Fetch approved images from 'gallery' table
        const { data, error } = await supabaseClient
            .from("gallery")
            .select("*")
            .eq("status", "approved")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error loading community gallery:", error);
            galleryGrid.innerHTML = '<div class="loading-state" style="color:var(--accent-red)">Failed to load memories.</div>';
            return;
        }

        galleryGrid.innerHTML = ""; // Clear loading state

        if (!data || data.length === 0) {
            galleryGrid.innerHTML = '<div class="loading-state">No shared memories yet. Be the first to upload!</div>';
            return;
        }

        // Render Cards
        data.forEach(item => {
            const itemDiv = document.createElement("div");
            itemDiv.className = "gallery-item"; // Matches CSS .community-grid .gallery-item

            const img = document.createElement("img");
            img.src = item.image_url;
            img.loading = "lazy";
            img.alt = item.caption || "Community Capture";

            const infoDiv = document.createElement("div");
            infoDiv.className = "photo-info"; // Matches CSS .community-grid .photo-info

            const h4 = document.createElement("h4");
            h4.textContent = item.user_name || "Anonymous";

            const p = document.createElement("p");
            p.textContent = item.caption || "";

            infoDiv.appendChild(h4);
            infoDiv.appendChild(p);

            itemDiv.appendChild(img);
            itemDiv.appendChild(infoDiv);

            galleryGrid.appendChild(itemDiv);
        });

    } catch (err) {
        console.error("Unexpected error in community gallery:", err);
        galleryGrid.innerHTML = '<div class="loading-state" style="color:var(--accent-red)">Something went wrong.</div>';
    }
}

