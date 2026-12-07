const backdrop = document.getElementById('modal-backdrop');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalSubmit = document.getElementById('modal-submit');
const meetingCode = document.getElementById('meeting-code');
const meetingName = document.getElementById('meeting-name');

function openModal(mode) {
    meetingCode.hidden = mode === 'schedule' || mode === 'new';
    meetingName.hidden = mode !== 'schedule';
    meetingCode.required = mode === 'join';
    meetingName.required = mode === 'schedule';

    if (mode === 'join') {
        modalTitle.textContent = 'Join a meeting';
        modalDescription.textContent = 'Enter the meeting code or paste an invite link.';
        modalSubmit.textContent = 'Join meeting';
    } else if (mode === 'schedule') {
        modalTitle.textContent = 'Schedule a meeting';
        modalDescription.textContent = 'Add a title and invite your team later.';
        modalSubmit.textContent = 'Schedule';
    } else {
        modalTitle.textContent = 'Start a new meeting';
        modalDescription.textContent = 'Your private meeting room is ready.';
        modalSubmit.textContent = 'Start now';
    }

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => (mode === 'schedule' ? meetingName : meetingCode).focus(), 100);
}

function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    meetingCode.value = '';
    meetingName.value = '';
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.querySelector('p').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
}

document.getElementById('join-meeting').addEventListener('click', () => openModal('join'));
document.getElementById('schedule-meeting').addEventListener('click', () => openModal('schedule'));
document.getElementById('new-meeting').addEventListener('click', () => openModal('new'));
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
backdrop.addEventListener('click', event => {
    if (event.target === backdrop) closeModal();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
});

document.getElementById('meeting-form').addEventListener('submit', event => {
    event.preventDefault();
    const message = modalSubmit.textContent === 'Schedule'
        ? 'Meeting scheduled successfully'
        : modalSubmit.textContent === 'Join meeting'
            ? 'Joining meeting'
            : 'Opening your meeting room';
    closeModal();
    showToast(message);
});

document.querySelectorAll('.meeting-card .join-button').forEach(button => {
    button.addEventListener('click', () => openModal('join'));
});

document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        const section = item.dataset.section;
        document.getElementById('page-title').textContent = section === 'Home' ? 'Good morning, Alex' : section;
        if (section !== 'Home') showToast(`${section} view selected`);
    });
});

const dateElement = document.getElementById('today-date');
dateElement.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
});

document.querySelectorAll('.outline-button').forEach(button => {
    if (button.id !== 'modal-cancel') {
        button.addEventListener('click', () => showToast('Meeting details opened'));
    }
});

document.getElementById('view-calendar').addEventListener('click', () => showToast('Calendar is up to date'));
document.getElementById('view-all').addEventListener('click', () => showToast('Showing all recent meetings'));
document.querySelector('.notification-button').addEventListener('click', () => showToast('You have no new notifications'));
