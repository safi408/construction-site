document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Initialize AOS (Animate On Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
    });

    // --- 2. Responsive AOS Fix (Zig-Zag on Mobile) ---
    const handleResponsiveAOS = () => {
        const isMobile = window.innerWidth <= 768;
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            if (isMobile) {
                if (index % 2 === 0) {
                    item.setAttribute('data-aos', 'fade-right'); 
                } else {
                    item.setAttribute('data-aos', 'fade-left'); 
                }
            } else {
                item.setAttribute('data-aos', 'fade-up');
            }
        });
        AOS.refresh();
    };

    handleResponsiveAOS();
    window.addEventListener('resize', handleResponsiveAOS);


    // --- 3. Mobile Menu Elements ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    // --- 4. Dropdown Elements ---
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownParent = document.querySelector('.dropdown');

    // --- 5. Open Mobile Menu ---
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navbar.classList.add('active');
        });
    }

    // --- 6. Close Mobile Menu ---
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    }

    // --- 7. Dropdown Click Logic (Mobile Only) ---
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault(); 
                dropdownParent.classList.toggle('show');
            }
        });
    }

    // --- 8. Close Dropdown Outside ---
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (dropdownParent && !dropdownParent.contains(e.target)) {
                dropdownParent.classList.remove('show');
            }
        }
    });


    // --- 10. FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items first
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
                otherItem.querySelector('.faq-question i').classList.remove('fa-minus');
                otherItem.querySelector('.faq-question i').classList.add('fa-plus');
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            }
        });
    });

    // Open the first item by default on load
    if (faqItems.length > 0) {
        const firstItem = faqItems[0];
        firstItem.classList.add('active');
        const firstAnswer = firstItem.querySelector('.faq-answer');
        firstAnswer.style.maxHeight = firstAnswer.scrollHeight + "px";
    }


    // --- 11. Initialize Swiper (Coverflow Testimonials) ---
    
    // 11.1 Initialize Swiper
    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true, 
        slidesPerView: "auto",
        loop: true,
        spaceBetween: 20, 
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        speed: 800, 
        coverflowEffect: {
            rotate: 0,       
            stretch: 0,      
            depth: 100,      
            modifier: 1,     
            slideShadows: true, 
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });

    // 11.2 Center Card Detection (for black active card)
    function updateCenterCard() {
        const slides = document.querySelectorAll('.swiper-slide');
        const screenCenter = window.innerWidth / 2;
        
        slides.forEach(slide => {
            const card = slide.querySelector('.testimonial-card');
            if(!card) return; // Skip if card doesn't exist
            
            const rect = slide.getBoundingClientRect();
            const slideCenter = rect.left + (rect.width / 2);
            
            // Check if slide is close to the center of the screen
            if (Math.abs(screenCenter - slideCenter) < 50) {
                card.classList.add('is-center');
            } else {
                card.classList.remove('is-center');
            }
        });
    }

    // Run on load, slide change, and transition end
    setTimeout(updateCenterCard, 100);
    if(swiper) {
        swiper.on('slideChange', updateCenterCard);
        swiper.on('transitionEnd', updateCenterCard);
    }
    window.addEventListener('resize', updateCenterCard);

});