// Ensure DOM is fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navigation on Scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle FontAwesome icon between bars and close
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    // Trigger once on page load
    revealOnScroll();
    // Re-trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 4. Newsletter Subscription Validation
    const subscribeForm = document.getElementById('subscribe-form');
    const emailInput = document.getElementById('email-input');
    const formMessage = document.getElementById('form-message');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            const emailValue = emailInput.value.trim();

            // Simple regex for email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailValue === '') {
                showMessage('Please enter your email address.', 'error');
            } else if (!emailRegex.test(emailValue)) {
                showMessage('Please enter a valid email format.', 'error');
            } else {
                // Simulate API call / Success
                const btn = document.getElementById('subscribe-btn');
                const originalText = btn.innerHTML;

                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
                btn.disabled = true;

                setTimeout(() => {
                    showMessage('Success! You have been subscribed.', 'success');
                    emailInput.value = '';
                    btn.innerHTML = originalText;
                    btn.disabled = false;

                    // Clear message after 4 seconds
                    setTimeout(() => {
                        formMessage.innerHTML = '';
                        formMessage.className = 'form-message';
                    }, 4000);
                }, 1500);
            }
        });
    }

    function showMessage(msg, type) {
        formMessage.innerText = msg;
        if (type === 'error') {
            formMessage.className = 'form-message msg-error';
        } else {
            formMessage.className = 'form-message msg-success';
        }
    }
});
