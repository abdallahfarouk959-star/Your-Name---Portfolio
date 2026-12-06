/* 1. Update Footer Year */
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* 2. Select Form & Display Elements */
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('user-name');
const messageInput = document.getElementById('user-message');
const feedbackBox = document.getElementById('feedback-box');
const visitorNotes = document.getElementById('visitor-notes');

/* 3. Handle Form Submission */
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const senderName = nameInput.value.trim();
    const senderMessage = messageInput.value.trim();

    if (!senderName || !senderMessage) {
      return;
    }

    feedbackBox.textContent = `Thanks, ${senderName}! Your message has been received.`;
    feedbackBox.classList.add('show');

    const noteCard = document.createElement('div');
    noteCard.className = 'note-card';
    noteCard.innerHTML = `
      <strong>${senderName}</strong>
      <p>${senderMessage}</p>
    `;
    visitorNotes.prepend(noteCard);

    contactForm.reset();

    setTimeout(function () {
      feedbackBox.classList.remove('show');
    }, 3500);
  });
}
