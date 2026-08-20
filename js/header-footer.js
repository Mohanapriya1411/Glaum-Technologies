/*=========================================
        LOAD HEADER & FOOTER
=========================================*/

document.addEventListener("DOMContentLoaded", async () => {

    await loadComponent("header.html", "header");
    await loadComponent("footer.html", "footer");

});

/*=========================================
        LOAD COMPONENT
=========================================*/

async function loadComponent(file, elementId) {

    try {

        const response = await fetch(file);

        if (!response.ok) {
            throw new Error(`${file} not found`);
        }

        const html = await response.text();

        const container = document.getElementById(elementId);

        if (!container) return;

        container.innerHTML = html;

        if (elementId === "header") {

            setActiveMenu();
            mobileMenu();
            stickyHeader();

        }

        if (elementId === "footer") {

            if (typeof initializeChat === "function") {
                initializeChat();
            }

        }

    } catch (error) {

        console.error(error);

    }

}

/*=========================================
        ACTIVE MENU
=========================================*/

function setActiveMenu() {

    // Current page name
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".menu a").forEach(link => {

        // Link page name only
        const href = link.getAttribute("href").split("/").pop().split("#")[0].split("?")[0];

        link.classList.remove("active");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

}

// Run after page load
document.addEventListener("DOMContentLoaded", setActiveMenu);


/*=========================================
        MOBILE MENU
=========================================*/

function mobileMenu() {

    const menuBtn = document.querySelector(".navbar-toggle");
    const navbar = document.querySelector(".navbar-collapse");

    if (!menuBtn || !navbar) return;

    menuBtn.addEventListener("click", () => {

        menuBtn.classList.toggle("active");
        navbar.classList.toggle("show");

    });

    document.querySelectorAll(".menu a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("show");
            menuBtn.classList.remove("active");

        });

    });

}

/*=========================================
        STICKY HEADER
=========================================*/

function stickyHeader() {

    const header = document.querySelector("header");

    if (!header) return;

    function updateHeader() {

        if (window.scrollY > 80) {

            header.classList.add("active");

        } else {

            header.classList.remove("active");

        }

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader);

}