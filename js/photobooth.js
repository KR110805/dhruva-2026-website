<<<<<<< HEAD
=======
import { supabaseClient } from "../supabaseClient.js";

>>>>>>> 4ebf57a (Initial commit: Dhruva 2026 website)
/* Photobooth Logic */
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('camera-stream');
    const captureBtn = document.getElementById('capture-btn');
<<<<<<< HEAD
    const downloadBtn = document.getElementById('download-btn');
=======
>>>>>>> 4ebf57a (Initial commit: Dhruva 2026 website)
    const snapshotGallery = document.getElementById('snapshot-gallery');

    let stream = null;

    // Initialize Camera
    async function initCamera() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            video.srcObject = stream;
            captureBtn.disabled = false;
            console.log("Camera initialized");
        } catch (err) {
            console.error("Camera access denied:", err);
            alert("Please allow camera access to use the Rift Photobooth.");
        }
    }

    if (video) {
        initCamera();
    }

<<<<<<< HEAD
    // Capture Snapshot
    if (captureBtn) {
        captureBtn.addEventListener('click', () => {
=======
    // Load existing captures from Supabase
    async function loadCaptures() {
        try {
            const { data, error } = await supabaseClient
                .from('photobooth')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (data && snapshotGallery) {
                snapshotGallery.innerHTML = '';
                data.forEach(item => {
                    addImgToGallery(item.image_url);
                });
            }
        } catch (error) {
            console.error("Error loading captures:", error);
        }
    }

    function addImgToGallery(url) {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'snapshot-item';
        img.loading = 'lazy';
        img.addEventListener('click', () => {
            const link = document.createElement('a');
            link.href = url;
            link.download = `dhruva_rift_${Date.now()}.png`;
            link.click();
        });
        if (snapshotGallery.firstChild) {
            snapshotGallery.insertBefore(img, snapshotGallery.firstChild);
        } else {
            snapshotGallery.appendChild(img);
        }
    }

    loadCaptures();

    // Capture Snapshot
    if (captureBtn) {
        captureBtn.addEventListener('click', async () => {
            captureBtn.disabled = true;
>>>>>>> 4ebf57a (Initial commit: Dhruva 2026 website)
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');

            // Apply "Rift" filter in canvas for the saved image
            ctx.filter = 'saturate(0.2) contrast(1.5) brightness(0.8) sepia(0.3) hue-rotate(-30deg)';
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const dataUrl = canvas.toDataURL('image/png');

<<<<<<< HEAD
            // Add to gallery
            const img = document.createElement('img');
            img.src = dataUrl;
            img.className = 'snapshot-item';

            // Allow clicking on thumbnail to download/view
            img.addEventListener('click', () => {
                const link = document.createElement('a');
                link.href = dataUrl;
                link.download = `dhruva_rift_${Date.now()}.png`;
                link.click();
            });

            if (snapshotGallery.firstChild) {
                snapshotGallery.insertBefore(img, snapshotGallery.firstChild);
            } else {
                snapshotGallery.appendChild(img);
            }
=======
            // Add to gallery locally first
            addImgToGallery(dataUrl);
>>>>>>> 4ebf57a (Initial commit: Dhruva 2026 website)

            // Flash effect
            const overlay = document.getElementById('lightning-overlay');
            if (overlay) {
                overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
                overlay.style.transition = 'none';
                setTimeout(() => {
                    overlay.style.transition = 'background-color 0.5s ease-out';
                    overlay.style.backgroundColor = 'rgba(220, 20, 60, 0)';
                }, 50);
            }
<<<<<<< HEAD
        });
    }
});
=======

            try {
                // Upload to Supabase
                const blob = await (await fetch(dataUrl)).blob();
                const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.png`;
                const filePath = fileName;

                const { data: uploadData, error: uploadError } = await supabaseClient.storage
                    .from("photobooth")
                    .upload(filePath, blob);

                if (uploadError) throw uploadError;

                const { data: publicUrlData } = supabaseClient.storage
                    .from("photobooth")
                    .getPublicUrl(filePath);

                const publicUrl = publicUrlData.publicUrl;

                const { error: dbError } = await supabaseClient
                    .from("photobooth")
                    .insert([{ image_url: publicUrl }]);

                if (dbError) throw dbError;
                console.log("Capture uploaded successfully:", publicUrl);

            } catch (error) {
                console.error("Upload failed:", error);
            } finally {
                captureBtn.disabled = false;
            }
        });
    }
});

>>>>>>> 4ebf57a (Initial commit: Dhruva 2026 website)
