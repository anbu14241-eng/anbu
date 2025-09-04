// Toggle navigation menu (for responsive designs if needed)
document.getElementById('menu-toggle').addEventListener('click', function () {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
});

// Simple form submission message
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Thank you for your message!';
    status.style.color = 'green';
    this.reset();
});