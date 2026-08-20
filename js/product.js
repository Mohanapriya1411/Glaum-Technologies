/* =========================================================
   GLAUM TECHNOLOGIES
   PRODUCTS PAGE JAVASCRIPT
   PREMIUM MODERNIST PRODUCT EXPERIENCE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. HERO CAROUSEL
       ===================================================== */

    const hero = document.getElementById("productHero");

    if (hero) {

        const slides = hero.querySelectorAll(".hero-slide");
        const dots = hero.querySelectorAll(".hero-dot");
        const counter = hero.querySelector(".current-slide");

        let currentSlide = 0;
        let autoSlide;
        let startX = 0;
        let endX = 0;

        const totalSlides = slides.length;


        /* ---------------------------------------------
           SHOW SLIDE
           --------------------------------------------- */

        function showSlide(index) {

            if (!slides.length) return;

            currentSlide =
                (index + totalSlides) % totalSlides;


            slides.forEach((slide, i) => {

                slide.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });


            dots.forEach((dot, i) => {

                dot.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });


            if (counter) {

                counter.textContent =
                    String(currentSlide + 1)
                    .padStart(2, "0");

            }

        }


        /* ---------------------------------------------
           NEXT SLIDE
           --------------------------------------------- */

        function nextSlide() {
            showSlide(currentSlide + 1);
        }


        /* ---------------------------------------------
           PREVIOUS SLIDE
           --------------------------------------------- */

        function previousSlide() {
            showSlide(currentSlide - 1);
        }


        /* ---------------------------------------------
           AUTO PLAY
           --------------------------------------------- */

        function startAutoSlide() {

            stopAutoSlide();

            autoSlide = setInterval(() => {

                nextSlide();

            }, 6000);

        }


        function stopAutoSlide() {

            if (autoSlide) {

                clearInterval(autoSlide);

                autoSlide = null;

            }

        }


        /* ---------------------------------------------
           DOT NAVIGATION
           --------------------------------------------- */

        dots.forEach((dot, index) => {

            dot.addEventListener("click", () => {

                showSlide(index);

                startAutoSlide();

            });

        });


        /* ---------------------------------------------
           PAUSE ON HOVER
           --------------------------------------------- */

        hero.addEventListener(
            "mouseenter",
            stopAutoSlide
        );

        hero.addEventListener(
            "mouseleave",
            startAutoSlide
        );


        /* ---------------------------------------------
           TOUCH SWIPE
           --------------------------------------------- */

        hero.addEventListener(
            "touchstart",
            (event) => {

                startX =
                    event.touches[0].clientX;

                stopAutoSlide();

            },
            { passive: true }
        );


        hero.addEventListener(
            "touchmove",
            (event) => {

                endX =
                    event.touches[0].clientX;

            },
            { passive: true }
        );


        hero.addEventListener(
            "touchend",
            () => {

                const difference =
                    startX - endX;

                const swipeThreshold = 50;


                if (
                    Math.abs(difference) >
                    swipeThreshold
                ) {

                    if (difference > 0) {

                        nextSlide();

                    } else {

                        previousSlide();

                    }

                }


                startAutoSlide();

            }
        );


        /* ---------------------------------------------
           KEYBOARD NAVIGATION
           --------------------------------------------- */

        document.addEventListener(
            "keydown",
            (event) => {

                if (
                    document.activeElement.tagName === "INPUT" ||
                    document.activeElement.tagName === "TEXTAREA"
                ) {
                    return;
                }


                if (event.key === "ArrowRight") {

                    nextSlide();

                    startAutoSlide();

                }


                if (event.key === "ArrowLeft") {

                    previousSlide();

                    startAutoSlide();

                }

            }
        );


        /* ---------------------------------------------
           INITIALIZE
           --------------------------------------------- */

        showSlide(0);

        startAutoSlide();

    }


    /* =====================================================
       02. OTHER PRODUCTS TOGGLE
       ===================================================== */

    const toggleButton =
        document.getElementById(
            "otherProductsToggle"
        );

    const productsGrid =
        document.getElementById(
            "otherProductsGrid"
        );


    if (toggleButton && productsGrid) {

        toggleButton.addEventListener(
            "click",
            () => {

                const isOpen =
                    productsGrid.classList.toggle(
                        "is-hidden"
                    );


                toggleButton.setAttribute(
                    "aria-expanded",
                    String(!isOpen)
                );


                const label =
                    toggleButton.querySelector(
                        "span"
                    );

                const icon =
                    toggleButton.querySelector(
                        "i"
                    );


                if (isOpen) {

                    if (label) {
                        label.textContent =
                            "View Products";
                    }

                    if (icon) {
                        icon.className =
                            "fa-solid fa-arrow-down";
                    }

                } else {

                    if (label) {
                        label.textContent =
                            "Hide Products";
                    }

                    if (icon) {
                        icon.className =
                            "fa-solid fa-arrow-up";
                    }

                }

            }
        );

    }


    /* =====================================================
       03. REVEAL ANIMATION
       ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".reveal"
        );


    if (
        revealElements.length &&
        "IntersectionObserver" in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "revealed"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -60px 0px"
                }
            );


        revealElements.forEach(
            element => {

                revealObserver.observe(
                    element
                );

            }
        );

    } else {

        revealElements.forEach(
            element => {

                element.classList.add(
                    "revealed"
                );

            }
        );

    }


    /* =====================================================
       04. PRODUCT CARD TILT EFFECT
       ===================================================== */

    const cards =
        document.querySelectorAll(
            ".other-product-card"
        );


    if (
        window.matchMedia(
            "(min-width: 900px)"
        ).matches
    ) {

        cards.forEach(card => {

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const centerX =
                        rect.width / 2;


                    const centerY =
                        rect.height / 2;


                    const rotateX =
                        ((y - centerY) /
                        centerY) * -2;


                    const rotateY =
                        ((x - centerX) /
                        centerX) * 2;


                    card.style.transform =
                        `translateY(-8px)
                         perspective(800px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)`;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        });

    }


    /* =====================================================
       05. HEADER SCROLL EFFECT
       ===================================================== */

    const header =
        document.getElementById("header");


    if (header) {

        let lastScroll =
            window.scrollY;


        function updateHeader() {

            const currentScroll =
                window.scrollY;


            if (currentScroll > 30) {

                header.classList.add(
                    "header-scrolled"
                );

            } else {

                header.classList.remove(
                    "header-scrolled"
                );

            }


            lastScroll =
                currentScroll;

        }


        window.addEventListener(
            "scroll",
            updateHeader,
            { passive: true }
        );


        updateHeader();

    }


    /* =====================================================
       06. SMOOTH SCROLL
       ===================================================== */

    const anchorLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    anchorLinks.forEach(link => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                event.preventDefault();


                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;


                const targetPosition =
                    target.getBoundingClientRect()
                        .top +
                    window.scrollY -
                    headerHeight;


                window.scrollTo({
                    top:
                        targetPosition,
                    behavior:
                        "smooth"
                });

            }
        );

    });


    /* =====================================================
       07. BUTTON RIPPLE EFFECT
       ===================================================== */

    const buttons =
        document.querySelectorAll(
            ".hero-btn, .product-btn, .other-product-link"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            function (event) {

                const ripple =
                    document.createElement(
                        "span"
                    );


                ripple.classList.add(
                    "button-ripple"
                );


                const rect =
                    this.getBoundingClientRect();


                ripple.style.left =
                    `${event.clientX - rect.left}px`;


                ripple.style.top =
                    `${event.clientY - rect.top}px`;


                this.appendChild(
                    ripple
                );


                setTimeout(() => {

                    ripple.remove();

                }, 600);

            }
        );

    });


    /* =====================================================
       08. ACTIVE PRODUCT SECTION
       ===================================================== */

    const productSections =
        document.querySelectorAll(
            ".featured-product-section, .product-detail-section"
        );


    const navProduct =
        document.getElementById(
            "products"
        );


    if (
        productSections.length &&
        navProduct &&
        "IntersectionObserver" in window
    ) {

        const sectionObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            navProduct.classList.add(
                                "active"
                            );

                        }

                    });

                },
                {
                    threshold: 0.2
                }
            );


        productSections.forEach(
            section => {

                sectionObserver.observe(
                    section
                );

            }
        );

    }


    /* =====================================================
       09. PREVENT IMAGE DRAGGING
       ===================================================== */

    document
        .querySelectorAll("img")
        .forEach(img => {

            img.setAttribute(
                "draggable",
                "false"
            );

        });


    /* =====================================================
       10. PAGE READY
       ===================================================== */

    document.body.classList.add(
        "page-loaded"
    );

});
/* =========================================================
   PRODUCT HERO CAROUSEL
   TRUEUP LITE → HOPON → YOGA APP
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    const counter = document.querySelector(".current-slide");

    if (!slides.length) return;

    let currentSlide = 0;
    let carouselTimer;

    const slideDuration = 6000;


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

        currentSlide = index;


        /* ---------- SLIDES ---------- */

        slides.forEach(function (slide, i) {

            slide.classList.remove("active");

            if (i === currentSlide) {
                slide.classList.add("active");
            }

        });


        /* ---------- DOTS ---------- */

        dots.forEach(function (dot, i) {

            dot.classList.remove("active");

            if (i === currentSlide) {
                dot.classList.add("active");
            }

        });


        /* ---------- COUNTER ---------- */

        if (counter) {

            counter.textContent =
                String(currentSlide + 1).padStart(2, "0");

        }

    }


    /* =====================================================
       NEXT SLIDE
       ===================================================== */

    function nextSlide() {

        showSlide(currentSlide + 1);

    }


    /* =====================================================
       START CAROUSEL
       ===================================================== */

    function startCarousel() {

        clearInterval(carouselTimer);

        carouselTimer = setInterval(
            nextSlide,
            slideDuration
        );

    }


    /* =====================================================
       DOT CLICK
       ===================================================== */

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);

            startCarousel();

        });

    });


    /* =====================================================
       PAUSE WHEN MOUSE IS OVER HERO
       ===================================================== */

    const hero =
        document.querySelector(".product-hero");


    if (hero) {

        hero.addEventListener(
            "mouseenter",
            function () {

                clearInterval(carouselTimer);

            }
        );


        hero.addEventListener(
            "mouseleave",
            function () {

                startCarousel();

            }
        );

    }


    /* =====================================================
       MOBILE SWIPE
       ===================================================== */

    let touchStartX = 0;
    let touchEndX = 0;


    if (hero) {

        hero.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].screenX;

            },
            { passive: true }
        );


        hero.addEventListener(
            "touchend",
            function (event) {

                touchEndX =
                    event.changedTouches[0].screenX;

                handleSwipe();

            },
            { passive: true }
        );

    }


    function handleSwipe() {

        const swipeDistance =
            touchStartX - touchEndX;


        if (Math.abs(swipeDistance) < 50) {
            return;
        }


        /* Swipe Left */

        if (swipeDistance > 0) {

            nextSlide();

        }


        /* Swipe Right */

        else {

            showSlide(currentSlide - 1);

        }


        startCarousel();

    }


    /* =====================================================
       KEYBOARD CONTROL
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "ArrowRight") {

                nextSlide();

                startCarousel();

            }


            if (event.key === "ArrowLeft") {

                showSlide(currentSlide - 1);

                startCarousel();

            }

        }
    );


    /* =====================================================
       INITIALIZE
       ===================================================== */

    showSlide(0);

    startCarousel();

});
/* =========================================================
   OTHER PRODUCTS — VIEW / HIDE
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const toggleButton =
        document.getElementById("otherProductsToggle");

    const productsGrid =
        document.getElementById("otherProductsGrid");


    /* Stop if elements are not found */

    if (!toggleButton || !productsGrid) {
        return;
    }


    /* =====================================================
       INITIAL STATE
       PRODUCTS HIDDEN
    ===================================================== */

    productsGrid.classList.remove("products-visible");

    toggleButton.classList.remove("active");

    toggleButton.setAttribute(
        "aria-expanded",
        "false"
    );


    /* =====================================================
       BUTTON CLICK
    ===================================================== */

    toggleButton.addEventListener("click", function () {

        const isOpen =
            productsGrid.classList.contains(
                "products-visible"
            );


        /* =================================================
           HIDE PRODUCTS
        ================================================= */

        if (isOpen) {

            productsGrid.classList.remove(
                "products-visible"
            );

            toggleButton.classList.remove(
                "active"
            );

            toggleButton.setAttribute(
                "aria-expanded",
                "false"
            );


            const buttonText =
                toggleButton.querySelector("span");

            if (buttonText) {

                buttonText.textContent =
                    "View Products";

            }


            /* Change icon */

            const icon =
                toggleButton.querySelector("i");

            if (icon) {

                icon.classList.remove(
                    "fa-arrow-up"
                );

                icon.classList.add(
                    "fa-arrow-down"
                );

            }

        }


        /* =================================================
           SHOW PRODUCTS
        ================================================= */

        else {

            productsGrid.classList.add(
                "products-visible"
            );

            toggleButton.classList.add(
                "active"
            );

            toggleButton.setAttribute(
                "aria-expanded",
                "true"
            );


            const buttonText =
                toggleButton.querySelector("span");

            if (buttonText) {

                buttonText.textContent =
                    "Hide Products";

            }


            /* Change icon */

            const icon =
                toggleButton.querySelector("i");

            if (icon) {

                icon.classList.remove(
                    "fa-arrow-down"
                );

                icon.classList.add(
                    "fa-arrow-up"
                );

            }

        }

    });


    /* =====================================================
       ESC KEY
       HIDE PRODUCTS
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                if (
                    productsGrid.classList.contains(
                        "products-visible"
                    )
                ) {

                    productsGrid.classList.remove(
                        "products-visible"
                    );

                    toggleButton.classList.remove(
                        "active"
                    );

                    toggleButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );


                    const buttonText =
                        toggleButton.querySelector("span");

                    if (buttonText) {

                        buttonText.textContent =
                            "View Products";

                    }


                    const icon =
                        toggleButton.querySelector("i");

                    if (icon) {

                        icon.classList.remove(
                            "fa-arrow-up"
                        );

                        icon.classList.add(
                            "fa-arrow-down"
                        );

                    }

                }

            }

        }
    );


    /* =====================================================
       SMOOTH SCROLL TO PRODUCTS
       WHEN OPENED
    ===================================================== */

    toggleButton.addEventListener(
        "click",
        function () {

            const isOpen =
                productsGrid.classList.contains(
                    "products-visible"
                );

            if (isOpen) {

                setTimeout(function () {

                    const firstCard =
                        productsGrid.querySelector(
                            ".other-product-card"
                        );

                    if (!firstCard) return;

                    const rect =
                        firstCard.getBoundingClientRect();

                    const cardVisible =
                        rect.top <
                            window.innerHeight &&
                        rect.bottom > 0;


                    /* Only scroll if products are below viewport */

                    if (!cardVisible) {

                        firstCard.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    }

                }, 350);

            }

        }
    );

});