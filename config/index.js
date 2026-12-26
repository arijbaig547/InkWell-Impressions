document.addEventListener('DOMContentLoaded', function() {
    // ===== HAMBURGER MENU =====
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburgerIcon = document.getElementById('hamburgerIcon');
    const body = document.body;
    
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.remove('hidden');
                body.style.overflow = 'hidden';
                hamburgerIcon.classList.remove('fa-bars');
                hamburgerIcon.classList.add('fa-xmark');
            } else {
                mobileMenu.classList.add('hidden');
                body.style.overflow = '';
                hamburgerIcon.classList.remove('fa-xmark');
                hamburgerIcon.classList.add('fa-bars');
            }
        });
    }
    
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            mobileMenu.classList.add('hidden');
            body.style.overflow = '';
            hamburgerIcon.classList.remove('fa-xmark');
            hamburgerIcon.classList.add('fa-bars');
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            body.style.overflow = '';
            hamburgerIcon.classList.remove('fa-xmark');
            hamburgerIcon.classList.add('fa-bars');
        }
    });

    // ===== GSAP REGISTER PLUGIN =====
    gsap.registerPlugin(ScrollTrigger);



/* ============================================================ */
/* CATEGORIES - CINEMATIC SPOTLIGHT SLIDER                       */
/* ============================================================ */

/* ============================================================ */
/* CATEGORIES - CONTINUOUS INFINITE AUTO SLIDER                 */
/* ============================================================ */

const categoriesSlider = document.getElementById('categoriesSlider');
const categoriesTrack = document.getElementById('categoriesTrack');
const categoriesOriginal = document.getElementById('categoriesOriginal');

if (categoriesSlider && categoriesTrack && categoriesOriginal) {

    // Remove previous duplicate
    categoriesTrack.querySelectorAll('.categories-card-group').forEach(group => {
        if (group !== categoriesOriginal) {
            group.remove();
        }
    });

    // Create exact duplicate
    const categoriesClone = categoriesOriginal.cloneNode(true);

    // Remove duplicate ID
    categoriesClone.removeAttribute('id');

    categoriesTrack.appendChild(categoriesClone);

    // Calculate speed based on actual content width
    function updateCategoriesSpeed() {

        const distance = categoriesOriginal.offsetWidth;

        const speed = 115; // Pixels per second

        const duration = distance / speed;

        categoriesTrack.style.animationDuration = `${duration}s`;
    }

    updateCategoriesSpeed();

    // Recalculate on resize
    window.addEventListener('resize', updateCategoriesSpeed);

}




// ============================================================
// ===== HERO BAG SLIDER - 3D CIRCULAR CAROUSEL (SINGLE) =====
// ============================================================
const bagSlider = document.getElementById('heroBagSlider');

if (bagSlider) {
    const bagSlides = bagSlider.querySelectorAll('.hero-bag-slide');
    let bagCurrentIndex = 0;
    let bagAutoInterval;
    const BAG_SLIDE_DURATION = 3500;

    function showBagSlide(index) {
        if (index === bagCurrentIndex) return;

        const currentSlide = bagSlides[bagCurrentIndex];
        const nextSlide = bagSlides[index];

        // Purani slide ko exit animation do
        currentSlide.classList.remove('active');
        currentSlide.classList.add('exiting');

        // Nayi slide ko activate karo
        nextSlide.classList.add('active');

        // Exit animation complete hone ke baad clean up
        setTimeout(() => {
            currentSlide.classList.remove('exiting');
        }, 900);

        bagCurrentIndex = index;
    }

    function nextBagSlide() {
        showBagSlide((bagCurrentIndex + 1) % bagSlides.length);
    }

    function startBagAutoSlide() {
        clearInterval(bagAutoInterval);
        bagAutoInterval = setInterval(nextBagSlide, BAG_SLIDE_DURATION);
    }

    if (bagSlides.length > 1) {
        startBagAutoSlide();

        // Hover pe pause
        bagSlider.addEventListener('mouseenter', () => clearInterval(bagAutoInterval));
        bagSlider.addEventListener('mouseleave', startBagAutoSlide);

        // Tab hidden ho to pause (resource save)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) clearInterval(bagAutoInterval);
            else startBagAutoSlide();
        });
    }
} // ===== HERO ANIMATIONS =====
    const heroTl = gsap.timeline();
    heroTl.from(".gs-hero-left > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" })
.from(".gs-hero-center", { y: 50, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
        .from(".gs-hero-right > *", { x: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" }, "-=0.8");

    // ===== HERO CENTER BAG =====


    // ===== STATS ANIMATIONS =====
   

    // ===== CATEGORIES ANIMATIONS =====
    gsap.from(".gs-category", {
        scrollTrigger: { trigger: ".gs-category", start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out"
    });

    // ===== WHY CHOOSE US ANIMATIONS =====
    gsap.from(".gs-why-left > *", {
        scrollTrigger: { trigger: ".gs-why-left", start: "top 80%" },
        x: -40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });
    gsap.from(".gs-why-right", {
        scrollTrigger: { trigger: ".gs-why-right", start: "top 80%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out"
    });

    // ===== ABOUT ANIMATIONS =====
    gsap.from(".gs-about-img", {
        scrollTrigger: { trigger: ".gs-about-img", start: "top 80%" },
        x: -50, opacity: 0, duration: 1, ease: "power2.out"
    });
    gsap.from(".gs-about-text > *", {
        scrollTrigger: { trigger: ".gs-about-text", start: "top 80%" },
        x: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power2.out"
    });

    // ===== CTA ANIMATION =====
    gsap.from(".gs-cta > *", {
        scrollTrigger: { trigger: ".gs-cta", start: "top 90%" },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out"
    });

    // ============================================================
    // ===== REVIEWS AUTO-SLIDER - 4 INDIVIDUAL REVIEWS =====
    // ============================================================
    const track = document.getElementById('reviews-track');
    const slides = document.querySelectorAll('.review-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('reviews-prev');
    const nextBtn = document.getElementById('reviews-next');
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentIndex = index;
        
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('bg-brand-red', i === currentIndex);
            dot.classList.toggle('bg-gray-300', i !== currentIndex);
        });
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 4000);
    }

    // Event Listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            prevSlide();
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            nextSlide();
            resetAutoSlide();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            goToSlide(index);
            resetAutoSlide();
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoSlide();
        }
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoSlide();
        }
    });

    // Start auto-sliding
    autoSlideInterval = setInterval(nextSlide, 4000);

    // Pause on hover
    const carouselWrapper = track ? track.parentElement : null;
    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', function() {
            clearInterval(autoSlideInterval);
        });
        carouselWrapper.addEventListener('mouseleave', function() {
            autoSlideInterval = setInterval(nextSlide, 4000);
        });
    }
});