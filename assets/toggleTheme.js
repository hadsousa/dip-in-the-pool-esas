function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('themeIcon');
    const currentTheme = html.getAttribute('data-bs-theme');

    if (currentTheme === 'light') {
        html.setAttribute('data-bs-theme', 'dark');
        icon.className = 'bi bi-sun-fill'; // Change to sun icon
    } else {
        html.setAttribute('data-bs-theme', 'light');
        icon.className = 'bi bi-moon-stars-fill'; // Change to moon icon
    }
}