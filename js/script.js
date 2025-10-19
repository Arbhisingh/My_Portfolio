$(document).ready(function(){
    // Typed.js for hero section
    if ($('.typed-text').length) {
        var typed = new Typed('.typed-text', {
            strings: ["Software Developer", "UI/UX Designer", "Freelancer", "Tech Enthusiast"],
            typeSpeed: 70,
            backSpeed: 50,
            loop: true
        });
    }

    // AOS (Animate On Scroll) initialization
    AOS.init({
        duration: 1000, // values from 0 to 3000, with step 50ms
        once: true, // whether animation should happen only once - while scrolling down
    });

    // Sticky Header & Active Nav Link
    $(window).scroll(function(){
        // Sticky header
        if($(this).scrollTop() > 50){
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }

        // Active nav link on scroll
        let scrollDistance = $(window).scrollTop();
        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance + 150) {
                $('header nav a.active').removeClass('active');
                $('header nav a').eq(i).addClass('active');
            }
        });

        // Back to top button visibility
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').addClass('active');
        } else {
            $('.back-to-top').removeClass('active');
        }
    });

    // Smooth scroll for nav links and scroll-down button
    $('a[href*="#"]').on('click', function(e) {
        let target = $(this.hash);
        if (target.length) {
            // e.preventDefault(); // Keep this commented if you want the hash in URL
            $('html, body').animate({
                scrollTop: target.offset().top - 80 // Adjust offset for fixed header
            }, 800);

            // Close mobile menu if open
            if ($('header nav').hasClass('active')) {
                $('header nav').removeClass('active');
                $('.menu-toggle i').removeClass('fa-times').addClass('fa-bars');
            }
        }
    });

    // Mobile Menu Toggle
    $('.menu-toggle').click(function(){
        $('header nav').toggleClass('active');
        $('.menu-toggle i').toggleClass('fa-bars fa-times');
    });

    // Project Filtering
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        let filterValue = $(this).data('filter');
        if (filterValue === 'all') {
            $('.project-item').show(400);
        } else {
            $('.project-item').not('[data-category="' + filterValue + '"]').hide(400);
            $('.project-item[data-category="' + filterValue + '"]').show(400);
        }
    });

    // Contact Form Submission (Basic - for demonstration)
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        // Add your form submission logic here (e.g., AJAX request)
        alert('Thank you for your message! I will get back to you soon.');
        $(this).trigger('reset'); // Reset form fields
    });

    // Skill Progress Bar Animation (when in viewport)
    // This is a more robust way to trigger animations when elements are visible
    // For simplicity, the CSS transition on width is used in style.css
    // If you need more control, you can use Intersection Observer API
    // Example: 
    /*
    const skillBars = document.querySelectorAll('.progress');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Trigger when 50% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.parentElement.previousElementSibling.querySelector('p:last-child').textContent;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
    */

    // Initialize progress bars (simple version, animates on load if visible)
    // More advanced would be to trigger on scroll into view
    $('.progress').each(function() {
        var width = $(this).parent().prev().find('p:last-child').text();
        $(this).css('width', width);
    });

});