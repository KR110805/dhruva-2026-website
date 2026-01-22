import { supabaseClient } from "../supabaseClient.js";

document.addEventListener("DOMContentLoaded", () => {
    const uploadBtn = document.getElementById("upload-btn");
    const photoInput = document.getElementById("photo");
    const nameInput = document.getElementById("name");
    const captionInput = document.getElementById("caption");
    const statusMsg = document.getElementById("msg");
    const fileLabelText = document.getElementById("file-text");

    // Fix File Label Update (Dynamic)
    if (photoInput) {
        photoInput.addEventListener("change", () => {
            if (photoInput.files.length > 0) {
                fileLabelText.textContent = photoInput.files[0].name;
            } else {
                fileLabelText.textContent = "Choose Photo";
            }
        });
    }

    if (!uploadBtn) {
        console.error("Upload Button not found!");
        return;
    }

    uploadBtn.addEventListener("click", async (e) => {
        e.preventDefault(); // Prevent form submission if inside a form tag
        console.log("Upload button clicked");

        // 1. Validation
        const file = photoInput.files[0];
        const name = nameInput.value.trim();
        const caption = captionInput.value.trim();

        if (!file || !name || !caption) {
            statusMsg.textContent = "Please fill all fields and select a photo.";
            statusMsg.style.color = "red";
            return;
        }

        statusMsg.textContent = "Uploading...";
        statusMsg.style.color = "#aaa";
        uploadBtn.disabled = true;

        try {
            // 2. Upload to Storage
            const fileExt = file.name.split(".").pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${fileName}`; // Upload directly to bucket root or specific folder if needed

            const { data: uploadData, error: uploadError } = await supabaseClient.storage
                .from("gallery") // Exactly "gallery" as per requirements
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            // 3. Get Public URL
            const { data: publicUrlData } = supabaseClient.storage
                .from("gallery")
                .getPublicUrl(filePath);

            const publicUrl = publicUrlData.publicUrl;

            // 4. Insert into Database
            const { error: dbError } = await supabaseClient
                .from("gallery") // Ensure this matches your table name
                .insert([
                    {
                        image_url: publicUrl,
                        user_name: name,
                        caption: caption,
                        status: "pending" // Default to pending moderation
                    }
                ]);

            if (dbError) throw dbError;

            // 5. Success
            statusMsg.textContent = "Upload successful! Waiting for approval.";
            statusMsg.style.color = "green";

            // Clear form
            photoInput.value = "";
            nameInput.value = "";
            captionInput.value = "";
            fileLabelText.textContent = "Choose Photo";

        } catch (error) {
            console.error("Upload error:", error);
            statusMsg.textContent = "Upload failed. Try again.";
            statusMsg.style.color = "red";
        } finally {
            uploadBtn.disabled = false;
        }
    });
});
