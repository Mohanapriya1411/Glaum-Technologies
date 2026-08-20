/*=========================================
        ACTIVE MENU
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const page = window.location.pathname
        .split("/")
        .pop()
        .replace(".html", "")
        .replace(".php", "");

    document.querySelectorAll(".headerrmenu a").forEach(link => {

        link.classList.remove("headerrmenu_active");

        if (
            (page === "" && link.id === "index") ||
            link.id === page
        ) {
            link.classList.add("headerrmenu_active");
        }

    });

    document.querySelectorAll(".footermenu a").forEach(link => {

        link.classList.remove("footermenu_active");

        if (
            (page === "" && link.id === "index") ||
            link.id === page
        ) {
            link.classList.add("footermenu_active");
        }

    });

});

/*=========================================
        HEADER SCROLL
=========================================*/

window.addEventListener("scroll", () => {

    const header = document.getElementById("header");

    if (window.scrollY > 80) {

        header.classList.add("small");

    } else {

        header.classList.remove("small");

    }

});


/*=========================================
        SCROLL ANIMATION
=========================================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".animate").forEach(item => {

    observer.observe(item);

});


/*=========================================
        PORTFOLIO FILTER
=========================================*/

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        document.querySelectorAll(".filter").forEach(item => {

            if (
                value === "all" ||
                item.classList.contains(value)
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});


/*=========================================
        NUMBER ONLY
=========================================*/

function isNumber(evt) {

    const charCode = evt.which || evt.keyCode;

    return !(charCode > 31 && (charCode < 48 || charCode > 57));

}
const swiper = new Swiper(".productSwiper", {
    loop: true,
    spaceBetween: 30,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});