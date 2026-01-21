import { supabaseClient } from "../supabaseClient.js";

document.addEventListener("DOMContentLoaded", async () => {
    const slideContainer = document.getElementById("hero-slides-container");
    if (!slideContainer) return;

    // Fetch images
    const { data, error } = await supabaseClient
        .from("previous_gallery")
        .select("image_url")
        .eq("year", "2025")
        .limit(12);

    if (error || !data || data.length === 0) {
        console.error("Gallery Hero: Failed to load images", error);
        return;
    }

    // Fisher-Yates Shuffle
    for (let i = data.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [data[i], data[j]] = [data[j], data[i]];
    }

    // Create Slides
    data.forEach((item, index) => {
        const slide = document.createElement("div");
        slide.className = "hero-slide";
        if (index === 0) slide.classList.add("active");
        slide.style.backgroundImage = `url('${item.image_url}')`;
        slideContainer.appendChild(slide);
    });

    // Auto-Rotation Logic
    let currentIndex = 0;
    const slides = slideContainer.getElementsByClassName("hero-slide");

    setInterval(() => {
        slides[currentIndex].classList.remove("active");
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add("active");
    }, 5000);
});
