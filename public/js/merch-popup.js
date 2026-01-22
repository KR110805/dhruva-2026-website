/**
 * Merchandise Popup Management
 * Handles the subtle merchandise T-shirt popup logic, 3D tilt effect, and session persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if user has already closed the popup in this session
    if (sessionStorage.getItem('dhruva_merch_popup_closed')) {
        console.log('Merch popup: Previously closed in this session.');
        return;
    }

    // Configuration
    const IMAGE_PATH = 'assets/images/Dhruva T-shirt.jpeg';
    const FORM_LINK = 'https://forms.gle/CigCnTFpmHxGZfRy9';
    const SHOW_DELAY = 7000; // 7 seconds

    // Create Popup Structure
    const popup = document.createElement('div');
    popup.id = 'merch-popup';
    popup.innerHTML = `
        <div class="merch-card" id="merch-card">
            <button class="merch-close-btn" id="merch-close" aria-label="Close Notification">×</button>
            <div class="merch-image-wrapper" id="merch-tilt-target">
                <img src="${IMAGE_PATH}" alt="Dhruva Official Merchandise" loading="lazy">
            </div>
        </div>
    `;

    document.body.appendChild(popup);

    const merchCard = document.getElementById('merch-card');
    const tiltTarget = document.getElementById('merch-tilt-target');
    const closeBtn = document.getElementById('merch-close');

    // Show Popup after delay
    setTimeout(() => {
        popup.classList.add('show');
        console.log('Merch popup: Displayed.');
    }, SHOW_DELAY);

    // Interaction: Close Button
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        merchCard.classList.add('interaction-stop'); // Stop animation
        popup.classList.remove('show');
        sessionStorage.setItem('dhruva_merch_popup_closed', 'true');

        // Remove from DOM after transition
        setTimeout(() => popup.remove(), 500);
        console.log('Merch popup: Closed and hidden for session.');
    });

    // Interaction: Redirect to Form
    merchCard.addEventListener('click', () => {
        merchCard.classList.add('interaction-stop'); // Stop animation
        window.open(FORM_LINK, '_blank');
        console.log('Merch popup: Redirecting to order form.');
    });

    // Visual Effect: 3D Tilt (Desktop only)
    if (window.innerWidth > 768) {
        merchCard.addEventListener('mousemove', (e) => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            const rect = merchCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (max 15 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            tiltTarget.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        merchCard.addEventListener('mouseleave', () => {
            tiltTarget.style.transform = 'rotateX(0) rotateY(0) scale(1)';
        });
    }
});
