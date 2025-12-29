document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinks');
    const contactForm = document.getElementById('contactForm');

    function navigateToPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');

            const targetLink = document.querySelector(`[data-page="${pageId}"]`);
            if (targetLink) {
                targetLink.classList.add('active');
            }

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
            }
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            navigateToPage(pageId);
        });
    });

    mobileMenuBtn.addEventListener('click', function() {
        navLinksContainer.classList.toggle('active');
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };

        console.log('Form submitted:', formData);

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;

        setTimeout(() => {
            alert('Thank you for your inquiry! Our team will contact you within 24 hours to schedule your consultation.');
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1000);
    });

    window.navigateToPage = navigateToPage;

    const currentHash = window.location.hash.substring(1);
    if (currentHash && document.getElementById(currentHash)) {
        navigateToPage(currentHash);
    }
});

document.addEventListener('click', function(e) {
    const navLinksContainer = document.getElementById('navLinks');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');

    if (navLinksContainer.classList.contains('active') &&
        !navLinksContainer.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)) {
        navLinksContainer.classList.remove('active');
    }
});