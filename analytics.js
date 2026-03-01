function setMode(mode) {
    document.body.classList.toggle('dark-mode', mode === 'dark');
    localStorage.setItem('sudoku-mode', mode);
}

function analyticsInit() {
    const modeToggle = document.getElementById('mode-toggle');
    if (modeToggle) {
        modeToggle.addEventListener('click', () => {
            setMode(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
        });
        setMode(localStorage.getItem('sudoku-mode') || 'light');
    }
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    const footer = document.getElementById('footer');
    if (footer) {
        footer.style.position = 'fixed';
        footer.style.left = '0';
        footer.style.right = '0';
        footer.style.bottom = '0';
        footer.style.zIndex = '10';
    }
}

window.analyticsInit = analyticsInit;
