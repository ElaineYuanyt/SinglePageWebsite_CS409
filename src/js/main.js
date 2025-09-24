document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header-section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Modals
    document.querySelectorAll('.project-card[data-modal]').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const modal = document.getElementById(card.getAttribute('data-modal'));
            if (modal) modal.classList.add('is-open');
        });
    });

    document.addEventListener('click', (e) => {
        if (e.target.matches('[data-close]') || e.target.closest('[data-close]')) {
            const modal = e.target.closest('.modal');
            if (modal) modal.classList.remove('is-open');
        }
    });

    // Carousel
    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const prevBtn = document.querySelector('.carousel-arrow.prev');
        const nextBtn = document.querySelector('.carousel-arrow.next');
        let index = 0;

        function update() {
            track.style.transform = `translateX(-${index * 100}%)`;
            slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
        }

        prevBtn?.addEventListener('click', () => {
            index = (index - 1 + slides.length) % slides.length;
            update();
        });
        nextBtn?.addEventListener('click', () => {
            index = (index + 1) % slides.length;
            update();
        });
        update();
    }

    // Navbar scroll effect
    function handleScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled', 'navbar-small');
            header.classList.remove('navbar-large');
        } else {
            header.classList.remove('scrolled', 'navbar-small');
            header.classList.add('navbar-large');
        }
    }

    // Mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
            }
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active navigation link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY;
        const isAtBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
        
        let current = isAtBottom ? 'contact' : '';
        
        if (!isAtBottom) {
            sections.forEach(section => {
                const sectionTop = section.offsetTop - header.offsetHeight - 100;
                if (scrollY >= sectionTop && scrollY < sectionTop + section.offsetHeight) {
                    current = section.getAttribute('id');
                }
            });
        }
        
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    // Event listeners
    window.addEventListener('scroll', () => {
        handleScroll();
        updateActiveNavLink();
    });

    // Initialize
    handleScroll();
    updateActiveNavLink();
});

