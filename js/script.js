// JavaScript for interactions

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Simple Progress Bar Animation for English Level
    const progressBar = document.querySelector('.progress-fill');
    
    // Create an Intersection Observer to animate the progress bar when text is visible
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger CSS transition
                progressBar.style.width = '100%';
                
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial state
    if(progressBar) {
        progressBar.style.width = '0%';
        const section = document.getElementById('idiomas');
        if(section) observer.observe(section);
    }
});
