

document.addEventListener("DOMContentLoaded", function () {

    new Swiper(".productSwiper", {

        /* =============================================
           BASIC SETTINGS
        ============================================== */

        loop: true,

        spaceBetween: 30,

        speed: 700,

        slidesPerView: 1,


        /* =============================================
           AUTOPLAY
        ============================================== */

        autoplay: {

            delay: 3000,

            disableOnInteraction: false,

            pauseOnMouseEnter: true

        },


        /* =============================================
           NAVIGATION
        ============================================== */

        navigation: {

            nextEl: ".productSwiper .swiper-button-next",

            prevEl: ".productSwiper .swiper-button-prev"

        },


        /* =============================================
           PAGINATION
        ============================================== */

        pagination: {

            el: ".productSwiper .swiper-pagination",

            clickable: true

        },


        /* =============================================
           RESPONSIVE
        ============================================== */

        breakpoints: {

            /* Mobile */

            0: {

                slidesPerView: 1,

                spaceBetween: 15

            },


            /* Tablet */

            768: {

                slidesPerView: 2,

                spaceBetween: 20

            },


            /* Desktop */

            1200: {

                slidesPerView: 3,

                spaceBetween: 30

            }

        }

    });

});

/* =========================================================
   HERO CAROUSEL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    const currentSlide = document.querySelector(".current-slide");
    const hero = document.querySelector(".hero");

    if (!slides.length) return;

    let currentIndex = 0;
    let autoSlide;

    const slideDuration = 5000;


    /* =====================================================
       SHOW SLIDE
    ===================================================== */

    function showSlide(index) {

        if (index >= slides.length) {
            index = 0;
        }

        if (index < 0) {
            index = slides.length - 1;
        }

        currentIndex = index;


        /* Remove active from all slides */
        slides.forEach((slide) => {
            slide.classList.remove("active");
        });


        /* Remove active from all dots */
        dots.forEach((dot) => {
            dot.classList.remove("active");
            dot.removeAttribute("aria-current");
        });


        /* Activate selected slide */
        slides[currentIndex].classList.add("active");


        /* Activate selected dot */
        if (dots[currentIndex]) {
            dots[currentIndex].classList.add("active");
            dots[currentIndex].setAttribute(
                "aria-current",
                "true"
            );
        }


        /* Update counter */
        if (currentSlide) {
            currentSlide.textContent =
                String(currentIndex + 1).padStart(2, "0");
        }
    }


    /* =====================================================
       NEXT SLIDE
    ===================================================== */

    function nextSlide() {
        showSlide(currentIndex + 1);
    }


    /* =====================================================
       START AUTO SLIDE
    ===================================================== */

    function startAutoSlide() {

        stopAutoSlide();

        autoSlide = setInterval(() => {
            nextSlide();
        }, slideDuration);
    }


    /* =====================================================
       STOP AUTO SLIDE
    ===================================================== */

    function stopAutoSlide() {

        if (autoSlide) {
            clearInterval(autoSlide);
            autoSlide = null;
        }
    }


    /* =====================================================
       DOT CLICK
    ===================================================== */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

            /* Restart timer after manual selection */
            startAutoSlide();

        });

    });


    /* =====================================================
       PAUSE WHEN MOUSE IS OVER HERO
    ===================================================== */

    if (hero) {

        hero.addEventListener("mouseenter", () => {
            stopAutoSlide();
        });

        hero.addEventListener("mouseleave", () => {
            startAutoSlide();
        });

    }


    /* =====================================================
       PAUSE WHEN TAB IS NOT ACTIVE
    ===================================================== */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopAutoSlide();
        } else {
            startAutoSlide();
        }

    });


    /* =====================================================
       KEYBOARD NAVIGATION
       LEFT / RIGHT ARROWS
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "ArrowRight") {

            nextSlide();
            startAutoSlide();

        }

        if (event.key === "ArrowLeft") {

            showSlide(currentIndex - 1);
            startAutoSlide();

        }

    });


    /* =====================================================
       TOUCH / SWIPE SUPPORT
    ===================================================== */

    let touchStartX = 0;
    let touchEndX = 0;


    if (hero) {

        hero.addEventListener("touchstart", (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

        }, { passive: true });


        hero.addEventListener("touchend", (event) => {

            touchEndX =
                event.changedTouches[0].screenX;

            handleSwipe();

        }, { passive: true });

    }


    function handleSwipe() {

        const swipeDistance =
            touchEndX - touchStartX;


        /* Swipe left → next */
        if (swipeDistance < -50) {

            nextSlide();
            startAutoSlide();

        }


        /* Swipe right → previous */
        if (swipeDistance > 50) {

            showSlide(currentIndex - 1);
            startAutoSlide();

        }

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    showSlide(0);
    startAutoSlide();

});