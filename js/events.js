import { supabaseClient } from "../supabaseClient.js";

document.addEventListener('DOMContentLoaded', async () => {
    const dayContainer = document.querySelector('.day-container');
    if (!dayContainer) return;

    const dayId = dayContainer.id; // e.g., "day-1"
    const dayNumber = parseInt(dayId.split('-')[1]);

    if (isNaN(dayNumber)) return;

    // --- Intersection Observer for Reveal Animations ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('reveal');
                    entry.target.classList.add('visible');
                }, index * 100);
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // 1. Fetch data from Supabase
    const { data: events, error } = await supabaseClient
        .from('events')
        .select('*')
        .eq('day', dayNumber)
        .order('created_at', { ascending: true });

    if (error) {
        console.error("Error fetching events:", error);
        return;
    }

    // 2. Clear hardcoded content
    const narrative = dayContainer.querySelector('.day-narrative');
    dayContainer.innerHTML = '';
    if (narrative) dayContainer.appendChild(narrative);

    // 3. Render Events and Modals
    events.forEach((event, index) => {
        const node = renderEventNode(dayContainer, event, index);
        if (node) revealObserver.observe(node);
        renderEventModal(event);
    });
});

function renderEventNode(container, event, index) {
    const side = index % 2 === 0 ? 'left' : 'right';
    const shapeClass = `shape-${(index % 3) + 1}`;

    let extraClasses = '';
    let style = '';
    if (event.day === 3 && event.event_key === 'dj-night') {
        extraClasses = ' center';
        style = 'width: 80%; left: 10%; text-align: center;';
    }

    const node = document.createElement('div');
    node.className = `event-node ${side}${extraClasses}`;
    if (style) node.setAttribute('style', style);

    node.innerHTML = `
        <div class="event-time">${event.time || 'ONLINE'}</div>
        <div class="event-card ${shapeClass}" data-event-id="${event.event_key}">
            <div class="card-content">
                <h3>${event.title}</h3>
                <p>${event.venue}</p>
            </div>
        </div>
    `;

    container.appendChild(node);
    return node;
}

function renderEventModal(event) {
    if (document.querySelector(`.modal-overlay[data-event-id="${event.event_key}"]`)) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.setAttribute('data-event-id', event.event_key);

    const studentCoords = event.student_coords || [];
    const facultyCoords = event.faculty_coords || [];

    const regBtnText = event.register_link ? 'REGISTER NOW' : 'ENTRIES CLOSED';
    const regBtnClass = event.register_link ? 'register-btn' : 'register-btn disabled';
    const helperText = event.register_link ? '' : '<p class="reg-helper-text">Registrations for this event are no longer open.</p>';

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-body">
                <h2 data-text="${event.title}">${event.title}</h2>
                <div class="modal-info">
                    <p><strong>TIME:</strong> ${event.time || 'Not specified'}</p>
                    <p><strong>VENUE:</strong> ${event.venue}</p>
                    <div class="modal-coords">
                        <div class="coord-group">
                            <h4>STUDENT COORDINATORS</h4>
                            <ul>
                                ${studentCoords.map(c => `<li>${c.name} <br> <span style="font-size: 0.8rem; color: #888;">${c.phone}</span></li>`).join('')}
                            </ul>
                        </div>
                        <div class="coord-group">
                            <h4>FACULTY COORDINATORS</h4>
                            <ul>
                                ${facultyCoords.map(c => `<li>${c}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
                <a href="${event.register_link || '#'}" target="${event.register_link ? '_blank' : '_self'}" class="${regBtnClass}">${regBtnText}</a>
                ${helperText}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}
