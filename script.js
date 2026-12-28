
/* =====================================================
   EAGLE CREST AEROSPACE
   MAIN WEBSITE JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.innerHTML = isOpen ? "✕" : "☰";

        });

        // Close menu after clicking a navigation link

        const navigationLinks = navLinks.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "☰";

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = "☰";

            }

        });

    }


    // =====================================
    // 2. AUTOMATIC FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 4. HEADER SCROLL EFFECT
    // =====================================

    const header = document.querySelector(".site-header");

    function updateHeader() {

        if (!header) {
            return;
        }

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // =====================================
    // 5. ACTIVE NAVIGATION HIGHLIGHT
    // =====================================

    const pageSections = document.querySelectorAll("main section[id]");
    const pageNavigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    if (pageSections.length && pageNavigationLinks.length) {

        function updateActiveNavigation() {

            let currentSection = "";

            pageSections.forEach(function (section) {

                const sectionTop = section.offsetTop - 150;
                const sectionBottom = sectionTop + section.offsetHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY < sectionBottom
                ) {
                    currentSection = section.getAttribute("id");
                }

            });

            pageNavigationLinks.forEach(function (link) {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + currentSection) {
                    link.classList.add("active");
                }

            });

        }

        window.addEventListener("scroll", updateActiveNavigation);

        updateActiveNavigation();

    }


    // =====================================
    // 6. REVEAL ELEMENTS WHEN SCROLLING
    // =====================================

    const revealElements = document.querySelectorAll(
        ".focus-card, .innovation-card, .project-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    // =====================================
    // 7. CONTACT EMAIL LINK
    // =====================================

    const contactEmail = document.querySelector(
        '.contact-form a[href^="mailto:"]'
    );

    if (contactEmail) {

        contactEmail.addEventListener("click", function () {

            console.log("Contact email link selected.");

        });

    }


    // =====================================
    // 8. WEBSITE READY
    // =====================================

    console.log("Eagle Crest Aerospace website loaded successfully.");

});
