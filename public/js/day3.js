document.addEventListener('DOMContentLoaded', () => {
    // --- DAY 3 IDENTITY & ATMOSPHERE ---
    const ambientGlow = document.getElementById('red-ambient-glow');
    if (ambientGlow) {
        setTimeout(() => {
            ambientGlow.classList.add('visible');
        }, 500);
    }

    // --- RARE RED LIGHTNING (Day 3 Intensity: Highest) ---
    const lightningOverlay = document.getElementById('lightning-overlay');
    const triggerLightning = () => {
        if (!lightningOverlay) return;

        // More frequent, shorter bursts for the finale
        if (Math.random() < 0.008) {
            lightningOverlay.style.backgroundColor = 'rgba(255, 0, 50, 0.6)';
            setTimeout(() => {
                lightningOverlay.style.backgroundColor = 'transparent';
            }, 50 + Math.random() * 80);
        }
        requestAnimationFrame(triggerLightning);
    };
    triggerLightning();

    // --- EVENT DATA FOR DAY 3 ---
    const eventData = {
        'hunger-games': {
            title: 'HUNGER GAMES',
            time: '08:30 AM',
            venue: 'ACADEMIC BUILDING (1ST FLOOR)',
            studentCoords: [
                { name: 'Sumit Chaskar', phone: '+91 93738 66007' },
                { name: 'Prathamesh Pawar', phone: '+91 77750 38155' }
            ],
            facultyCoords: ['Prof. Yogiraj Deshmukh', 'Prof. Asawari Bhalerao'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdEwmQy-N1KmA0DScnL9lPGSfCBeTUDkES-t-Lfyqji3l7sug/viewform'
        },
        'shark-tank': {
            title: 'I2IT SHARK TANK (CXO)',
            time: '09:30 AM',
            venue: 'ACADEMIC BLOCK (A-121)',
            studentCoords: [
                { name: 'Sarvesh Panpaliya', phone: '+91 95034 83291' },
                { name: 'Samarth Uttampalle', phone: '+91 72492 21605' }
            ],
            facultyCoords: ['Dr. Rajesh Chowdhary', 'Dr. Sandip Patil'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdoMOH1rt3zu6AP_pvqj3E_HTjtvPXqbuK4Rxk3N222LfiCPQ/viewform'
        },
        'techquest': {
            title: 'TECHQUEST',
            time: '11:00 AM',
            venue: 'A-314',
            studentCoords: [
                { name: 'Ashutosh Mali', phone: '+91 97645 15155' },
                { name: 'Radhika Sharma', phone: '+91 86260 98491' }
            ],
            facultyCoords: ['Prof. Poonam Deokar', 'Prof. Monali Deshmukh', 'Prof. Suvarna Bhagwat'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLScm11R_vBIOF7tsHARlbGAWjGyyFkj53P4-r7H2TyQKLZfPzQ/viewform'
        },
        'ipl-auction': {
            title: 'IPL AUCTION',
            time: '01:00 PM',
            venue: 'ACADEMIC BLOCK (A-307)',
            studentCoords: [
                { name: 'Hariom Khaladkar', phone: '+91 84217 41089' },
                { name: 'Ansh Tokase', phone: '+91 88057 37755' }
            ],
            facultyCoords: ['Prof. Rahul Joshi', 'Prof. Prashant Ahire'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdq912YG8NqohwWllEkVRbFTaEld1fIgLGtQX_A9Keuw52TVA/viewform'
        },
        'squid-game': {
            title: 'SQUID GAME',
            time: '01:00 PM',
            venue: 'BESIDES PPCRC',
            studentCoords: [
                { name: 'Ashutosh Gadhave', phone: '+91 72767 99954' },
                { name: 'Atharva Bejewar', phone: '+91 76209 46964' },
                { name: 'Sanika Gaikwad', phone: '+91 80105 12145' }
            ],
            facultyCoords: ['Prof. Sonal Kulkarni', 'Prof. Pradnya Shinde', 'Prof. Ruplai Yeole', 'Dr. Varsha Deogavkar'],
            registerLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdHba5xUYH85_i7-XujDZAF9c-zRbWtiYy6J_7HH3I354IUwg/viewform'
        },
        'dance-competition': {
            title: 'DANCE COMPETITION',
            time: '05:00 PM',
            venue: 'STAGE',
            studentCoords: [
                { name: 'Siddhi Deshmukh', phone: '+91 70203 88458' }
            ],
            facultyCoords: ['Prof. Shital Wadaganve', 'Prof. Roma Paliwal'],
            registerLink: null
        },
        'fashion-show': {
            title: 'FASHION SHOW',
            time: '07:00 PM',
            venue: 'STAGE',
            studentCoords: [
                { name: 'Aishwarya Kokate', phone: '+91 87672 94896' },
                { name: 'Aditya Bidgar', phone: '+91 89997 69704' },
                { name: 'Avanti Kumanwar', phone: '+91 85549 82672' }
            ],
            facultyCoords: ['Prof. Vaidehi Banerjee', 'Mrs. Namita Shende', 'Prof. Minal Badgujar', 'Prof. Suvarna Sonone'],
            registerLink: null
        },
        'dj-night': {
            title: 'DJ NIGHT',
            time: '07:30 PM',
            venue: 'STAGE',
            studentCoords: [
                { name: 'Rajat Kulkarni', phone: '+91 91724 29821' }
            ],
            facultyCoords: ['All HODs'],
            registerLink: null
        }
    };

    // --- MODAL LOGIC (Cloned from Day 1/2) ---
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
