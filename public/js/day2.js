document.addEventListener('DOMContentLoaded', () => {
    // --- DAY 2 IDENTITY & ATMOSPHERE ---
    const ambientGlow = document.getElementById('red-ambient-glow');
    if (ambientGlow) {
        setTimeout(() => {
            ambientGlow.classList.add('visible');
        }, 500);
    }

    // --- RARE RED LIGHTNING (Day 2 Intensity: slightly higher frequency) ---
    const lightningOverlay = document.getElementById('lightning-overlay');
    const triggerLightning = () => {
        if (!lightningOverlay) return;

        // Rare chance for red lightning (Increased from 0.003 to 0.005 for Day 2)
        if (Math.random() < 0.005) {
            lightningOverlay.style.backgroundColor = 'rgba(255, 0, 0, 0.5)';
            setTimeout(() => {
                lightningOverlay.style.backgroundColor = 'transparent';
            }, 50 + Math.random() * 120);
        }
        requestAnimationFrame(triggerLightning);
    };
    triggerLightning();

    // --- EVENT DATA FOR DAY 2 ---
    const eventData = {
        'granth-dindi': {
            title: 'GRANTH DINDI & TRADITIONAL DAY',
            time: '08:30 AM',
            venue: 'LIBRARY & PARKING SPACE',
            studentCoords: [
                { name: 'Geeta Dhumane', phone: '+91 97672 17978' },
                { name: 'Shravani Mahale', phone: '+91 83085 98045' }
            ],
            facultyCoords: ['Mr. Prabodhan Sawant', 'Prof. Amit Kasar'],
            registerLink: null
        },
        'dhwani': {
            title: 'DHWANI',
            time: '11:30 AM',
            venue: 'ACADEMIC BLOCK (GF)',
            studentCoords: [
                { name: 'Vedant Mali', phone: '+91 81497 44530' },
                { name: 'Sarvardhyna Jadhav', phone: '+91 88301 26138' },
                { name: 'Vaibhavi Shaha', phone: '+91 86692 96851' }
            ],
            facultyCoords: ['Prof. Mahesh Waghmare', 'Mr. Swapnil Khambayat'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdCPM54eF0pv6SCuLyXjprVC3SDYwwNVhkWbvNMH_8r-NGFtg/viewform'
        },
        'code-to-crack': {
            title: 'CODE TO CRACK',
            time: '01:30 PM',
            venue: 'A-213',
            studentCoords: [
                { name: 'Rishiraj Awasthi', phone: '+91 93736 24210' },
                { name: 'Vallabh Kulkarni', phone: '+91 96996 48440' },
                { name: 'Rudra More', phone: '+91 98346 83813' }
            ],
            facultyCoords: ['Dr. Deepak Uplaonkar', 'Dr. Tarun Kumar', 'Prof. Bhavana Tayde'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSfq01aHVqijVa0Er2bigKBe4VbDOhl1hoMZ36ZWPnorNUw98Q/viewform'
        },
        'flash-mob': {
            title: 'FLASH MOB',
            time: '04:00 PM',
            venue: 'PARKING SPACE',
            studentCoords: [
                { name: 'Diksha Kalambe', phone: '+91 93223 97519' },
                { name: 'Lokesh Lanjewar', phone: '+91 84088 70310' },
                { name: 'Arohi Kanawade', phone: '+91 84461 63685' },
                { name: 'Sakshi Kulkarni', phone: '+91 92732 57693' }
            ],
            facultyCoords: ['Prof. Dia Magnani', 'Prof. Kimi Ramteke', 'Dr. Smita Nande'],
            registerLink: null
        },
        'band-wars': {
            title: 'BAND WARS',
            time: '05:30 PM',
            venue: 'STAGE',
            studentCoords: [
                { name: 'Yasharth Srivastava', phone: '+91 93763 01696' }
            ],
            facultyCoords: ['Prof. Sarang Saoji', 'Prof. Mandar Datar'],
            registerLink: null
        },
        'external-band': {
            title: 'EXTERNAL BAND PERFORMANCE',
            time: '07:00 PM',
            venue: 'STAGE',
            studentCoords: [
                { name: 'Dhruv Deore', phone: '+91 82378 44479' }
            ],
            facultyCoords: ['—'],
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
