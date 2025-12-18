// document.getElementById('emailBtn').addEventListener('click', function () {
//     const email = document.getElementById('email');
//     email.classList.toggle('hidden');
// });

document.getElementById('emailBtn').addEventListener('click', function () {
    const email = document.getElementById('email');
    email.classList.toggle('hidden');
});

// Dark mode toggle
const toggle = document.getElementById('darkToggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
