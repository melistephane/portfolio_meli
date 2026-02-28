document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Gestion des animations au défilement (Intersection Observer avec Cubic-bezier)
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // L'animation ne se joue qu'une fois
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Gestion du fond de la Navbar au défilement
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
            navbar.style.padding = '0.8rem 5%';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
            navbar.style.padding = '1.2rem 5%';
        }
    });

    // 3. Navigation fluide (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Décalage pour prendre en compte la hauteur de la navbar fixe
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Léger effet Parallax sur les badges de la Hero section au mouvement de la souris (Optionnel mais ajoute du dynamisme)
    const hero = document.querySelector('.hero');
    const badges = document.querySelectorAll('.floating-badge');

    if(hero && badges.length > 0) {
        hero.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 90;
            const y = (window.innerHeight - e.pageY * 2) / 90;

            badges[0].style.transform = `translate(${x}px, ${y}px)`;
            badges[1].style.transform = `translate(${x * -1}px, ${y * -1}px)`;
        });
        
        // Réinitialisation de la position quand la souris quitte la zone
        hero.addEventListener('mouseleave', () => {
            badges[0].style.transform = 'translate(0px, 0px)';
            badges[1].style.transform = 'translate(0px, 0px)';
        });
    }
});

