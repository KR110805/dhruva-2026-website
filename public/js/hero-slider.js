import { supabaseClient } from "./supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
    const hero = document.getElementById("hero-slider");
    if (!hero) {
        console.error("Hero slider container not found");
        return;
    }

    const { data, error } = await supabaseClient
        .from("previous_gallery")
        .select("image_url")
        .eq("year", "2025")
        .limit(6);

    if (error || !data || data.length === 0) {
        console.error("Hero data fetch failed", error);
        return;
    }

    let index = 0;
    const slides = data.map((item, i) => {
        const img = new Image();
        img.src = item.image_url;
        img.style.opacity = i === 0 ? "1" : "0";
        hero.appendChild(img);
        return img;
    });

    setInterval(() => {
        slides[index].style.opacity = "0";
        index = (index + 1) % slides.length;
        slides[index].style.opacity = "1";
    }, 5000);
});
