document.getElementById('clickMe').addEventListener('click', function() {
    document.getElementById('message').textContent = 'Yay! Git is working! 🎉';
});
// Add dark mode toggle
const darkModeToggle = document.createElement('button');
darkModeToggle.textContent = 'Toggle Dark Mode';
darkModeToggle.style.marginLeft = '10px';
document.querySelector('header').appendChild(darkModeToggle);

darkModeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
});