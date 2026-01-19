/**
 * UI elements and State Initialization
 */
const btnToggle = document.getElementById('theme-toggle');
const bodyElement = document.body;

/**
 * Initialization: Retrieve stored theme preference from LocalStorage
 * Ensures UI consistency across page reloads (Persistence)
 */
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    bodyElement.classList.add('dark-mode');
}

/**
 * Event Listener: Toggle Theme Logic
 * Updates DOM class and syncs state to LocalStorage
 */
btnToggle.addEventListener('click', () => {
    // Toggle dark mode class on body
    bodyElement.classList.toggle('dark-mode');

    // Determine current state to update persistent storage
    let theme = 'light';
    if (bodyElement.classList.contains('dark-mode')) {
        theme = 'dark';
    }
    
    // Write theme preference to LocalStorage
    localStorage.setItem('theme', theme);
});