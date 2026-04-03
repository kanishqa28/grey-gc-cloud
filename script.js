document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Toggle Logic
    const langBtn = document.getElementById('lang-toggle');
    let currentLang = 'en';

    // Helper function to switch languages
    const toggleLanguage = () => {
        const newLang = currentLang === 'en' ? 'hi' : 'en';
        
        // Select all elements that have both data-en and data-hi attributes
        const translatableElements = document.querySelectorAll('[data-en][data-hi]');
        
        translatableElements.forEach(el => {
            el.textContent = el.getAttribute(`data-${newLang}`);
        });

        // Toggle Button Text based on language direction
        if (newLang === 'hi') {
            langBtn.textContent = 'Read in English';
        } else {
            langBtn.textContent = 'हिंदी में पढ़ें';
        }

        currentLang = newLang;
    };

    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }

    // 2. Mobile Menu Toggle Logic
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon from bars to xmark
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Optional: Pause ticker on hover
    const tickerContent = document.querySelector('.ticker-content');
    const tickerScroll = document.querySelector('.ticker-scroll');

    if (tickerContent && tickerScroll) {
        tickerContent.addEventListener('mouseenter', () => {
            tickerScroll.style.animationPlayState = 'paused';
        });
        tickerContent.addEventListener('mouseleave', () => {
            tickerScroll.style.animationPlayState = 'running';
        });
    }

    // 4. Real Time Clock Update
    const timeDisplay = document.getElementById('real-time');
    if (timeDisplay) {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { hour12: false });
            timeDisplay.textContent = timeString;
        };
        updateTime();
        setInterval(updateTime, 1000);
    }

    // 5. Simulated Authentication Toggle
    const btnSignIn = document.getElementById('auth-signin');
    const btnLogOut = document.getElementById('auth-logout');
    const linkAdmin = document.getElementById('auth-admin');

    if (btnSignIn && btnLogOut && linkAdmin) {
        // Read simulated state from LocalStorage
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

        const updateAuthUI = (loggedIn) => {
            if (loggedIn) {
                btnSignIn.style.display = 'none';
                btnLogOut.style.display = 'inline-block';
                linkAdmin.style.display = 'inline-block';
            } else {
                btnSignIn.style.display = 'inline-block';
                btnLogOut.style.display = 'none';
                linkAdmin.style.display = 'none';
            }
        };

        // Initialize state
        updateAuthUI(isLoggedIn);

        // Handlers
        btnSignIn.addEventListener('click', () => {
            localStorage.setItem('isLoggedIn', 'true');
            updateAuthUI(true);
        });

        btnLogOut.addEventListener('click', () => {
            localStorage.setItem('isLoggedIn', 'false');
            updateAuthUI(false);
        });
    }
});
