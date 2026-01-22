document.addEventListener('DOMContentLoaded', () => {
    // --- DAY 1 IDENTITY & ATMOSPHERE ---
    const ambientGlow = document.getElementById('red-ambient-glow');
    if (ambientGlow) {
        setTimeout(() => {
            ambientGlow.classList.add('visible');
        }, 500);
    }

    // --- RARE RED LIGHTNING ---
    const lightningOverlay = document.getElementById('lightning-overlay');
    const triggerLightning = () => {
        if (!lightningOverlay) return;

        // Rare chance for red lightning
        if (Math.random() < 0.003) {
            // Flash with lower opacity and subtle red
            lightningOverlay.style.transition = 'none';
            lightningOverlay.style.backgroundColor = 'rgba(255, 50, 50, 0.15)';
            lightningOverlay.style.opacity = '1';

            setTimeout(() => {
                lightningOverlay.style.transition = 'opacity 0.15s ease-out';
                lightningOverlay.style.opacity = '0';
            }, 50 + Math.random() * 80);
        }
        requestAnimationFrame(triggerLightning);
    };
    triggerLightning();

    // --- EVENT DATA ---
    const eventData = {
        'robo-race': {
            title: 'ROBO RACE',
            time: '08:30 AM',
            venue: 'GROUND FLOOR, ACADEMIC BUILDING',
            studentCoords: [
                { name: 'Sameer Patil', phone: '+91 98232 81870' },
                { name: 'Krutik Patil', phone: '+91 91724 46851' },
                { name: 'Kartik Patil', phone: '+91 86696 09347' }
            ],
            facultyCoords: ['Prof. Ashwini Kulkarni', 'Prof. Anjali Jagtap'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSc61yP6lHJzQO7tifFUgy2t43uIC9SSns9cctv520zYIyuBiQ/viewform'
        },
        'cinema-day': {
            title: 'CINEMA DAY',
            time: '08:30 AM',
            venue: 'LIBRARY & PARKING SPACE',
            studentCoords: [
                { name: 'Atharv Bodhane', phone: '+91 78756 76692' }
            ],
            facultyCoords: ['Prof. Mahadevi Namose', 'Prof. Pallavi Yevale'],
            registerLink: null
        },
        'treasure-hunt': {
            title: 'TREASURE HUNT',
            time: '11:30 AM',
            venue: 'WHOLE CAMPUS',
            studentCoords: [
                { name: 'Chaitanya Patil', phone: '+91 95799 25216' },
                { name: 'Ved Khairnar', phone: '+91 92841 88097' }
            ],
            facultyCoords: ['Dr. Prateeksha Chouksey', 'Prof. Prachi Taman'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdgy1PBS3M1alB0xSUQBO37utYNVBVJRuWDgHBfQGgPhmaWJg/viewform'
        },
        'hackathon': {
            title: 'HACKATHON',
            time: '11:00 AM',
            venue: 'PPCRC',
            studentCoords: [
                { name: 'Tushar Kedar', phone: '+91 88055 04538' },
                { name: 'Aditya Sonar', phone: '+91 93223 49860' }
            ],
            facultyCoords: ['Dr. Risil Chhatrala', 'Dr. Deptii Chaudhari', 'Prof. Santosh Ambare'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSeFRRzpWruE0nLq0rA5BsEDTITMhf6GQ3iL7Ll3nJpsNDUEWg/viewform'
        },
        'ewaste-craft': {
            title: 'E-WASTE TO CRAFT',
            time: '02:00 PM',
            venue: '1ST FLOOR, D SECTION',
            studentCoords: [
                { name: 'Soham Mali', phone: '+91 91293 03153' }
            ],
            facultyCoords: ['Prof. Bhagyashri Thorat'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSesvRjBswUPEIkXMBw56BkJsV8l4V5-vHqCxq8zAc8gc5rfgQ/viewform'
        },
        'bgmi': {
            title: 'BGMI',
            time: '02:00 PM',
            venue: 'A-214',
            studentCoords: [
                { name: 'Atharva Baviskar', phone: '+91 74988 75334' },
                { name: 'Siddhant Kulkarni', phone: '+91 86685 40385' }
            ],
            facultyCoords: ['Prof. Sujata Virulkar', 'Dr. Shewta Jain', 'Prof. Harshali Chaudhari'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSf4R6M6xaPs414oI7nDaSRqBiYo8zqyXPVZFB3TbdBtx_gvSA/viewform'
        },
        'valorant': {
            title: 'VALORANT',
            time: 'Not specified',
            venue: 'ONLINE',
            studentCoords: [
                { name: 'Vedant Gosavi', phone: '+91 91680 78944' }
            ],
            facultyCoords: ['Prof. Gaurav Malode', 'Prof. Pravin Aher'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdwVxERfU5fOefBQC0Htla1d3r1ikFH5WAZhx3RLlEwkX8D8A/viewform'
        },
        'mehfil': {
            title: 'MEHFIL',
            time: '06:00 PM',
            venue: 'AMPHITHEATER',
            studentCoords: [
                { name: 'Viraj Pandit', phone: '+91 73853 34879' },
                { name: 'Daresh Andholkar', phone: '+91 70587 28353' }
            ],
            facultyCoords: ['Prof. Prakash Kshirsagar', 'Prof. Prashant Sakunde'],
            registerLink: null
        }
    };

    // --- MODAL LOGIC ---
    const modal = document.getElementById('event-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalTime = document.getElementById('modal-time');
    const modalVenue = document.getElementById('modal-venue');
    const studentList = document.getElementById('modal-student-coords');
    const facultyList = document.getElementById('modal-faculty-coords');
    const registerBtn = document.getElementById('modal-register');
    const regHelper = document.getElementById('modal-reg-helper');
    const closeBtn = document.querySelector('.modal-close');

    const openModal = (eventId) => {
        const data = eventData[eventId];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalTime.textContent = data.time;
        modalVenue.textContent = data.venue;

        // Registration State Logic
        if (data.registerLink) {
            registerBtn.href = data.registerLink;
            registerBtn.textContent = 'REGISTER NOW';
            registerBtn.classList.remove('disabled');
            regHelper?.classList.add('hidden');
        } else {
            registerBtn.href = '#';
            registerBtn.textContent = 'ENTRIES CLOSED';
            registerBtn.classList.add('disabled');
            if (regHelper) {
                regHelper.textContent = 'Registrations for this event are no longer open.';
                regHelper.classList.remove('hidden');
            }
        }

        // Student Coords with Contacts
        studentList.innerHTML = data.studentCoords.map(c =>
            `<li>${c.name} <br> <span style="font-size: 0.8rem; color: #888;">${c.phone}</span></li>`
        ).join('');

        facultyList.innerHTML = data.facultyCoords.map(c => `<li>${c}</li>`).join('');

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scroll

        // Duck audio
        if (window.audioManager) {
            window.audioManager.duck();
        }
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scroll

        // Unduck audio
        if (window.audioManager) {
            window.audioManager.unduck();
        }
    };

    document.querySelectorAll('.event-card-wrapper').forEach(card => {
        card.addEventListener('click', () => {
            const eventId = card.getAttribute('data-event');
            openModal(eventId);
        });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // --- SCROLL REVEAL (Intersection Observer) ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered reveal
                setTimeout(() => {
                    entry.target.classList.add('reveal');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.event-node').forEach(node => {
        revealObserver.observe(node);
    });


});
