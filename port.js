document.addEventListener('DOMContentLoaded', () => {

    // Add this line right here:
    document.body.classList.add('js-enabled');

    // ... keep all the rest of your existing JS code exactly the same ...
    // --- Custom Cursor Trailing Effect ---
    const cursorOutline = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');

    if (window.innerWidth > 992) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Instantly move the anchor dot
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Delayed / Lag-follow effect for outer outline
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 120, fill: "forwards" });
        });

        // Expanded cursor effect on interactive items
        const interactiveElements = document.querySelectorAll('a, .project-card, button, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '45px';
                cursorOutline.style.height = '45px';
                cursorOutline.style.backgroundColor = 'rgba(198, 255, 0, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '25px';
                cursorOutline.style.height = '25px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }

    // --- Sticky Navigation Scroll Handling ---
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        // Sticky transition trigger
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link tracking on scroll window
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === currentSectionId) {
                item.classList.add('active');
            }
        });
    });

    // --- Mobile Responsive Navigation Menu Toggle 
    //const mobileMenuBtn = document.getElementById('mobile-menu');
   // const mobileMenuBtn = document.getElementById('nav links');
    

   // mobileMenuBtn.addEventListener('click', () => {
   //     mobileMenuBtn.classList.toggle('active');
   //     navLinksList.classList.toggle('active');
   // });

    // Close mobile overlay on specific page navigation clicks
  //  document.querySelectorAll('.nav-links a').forEach(link => {
  //      link.addEventListener('click', () => {
  //          mobileMenuBtn.classList.remove('active');
  //          navLinksList.classList.remove('active');
  //      });
  //  });---

// --- Mobile Responsive Navigation Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinksList = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinksList) {

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinksList.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinksList.classList.remove('active');
        });
    });

}



    // --- Scroll Triggered Content Reveal Engine ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Keeps elements visible after appearing
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Adjust triggers to fire slightly before element view boundary
    });

    revealElements.forEach(element => {
        revealOnScrollObserver.observe(element);
    });
})