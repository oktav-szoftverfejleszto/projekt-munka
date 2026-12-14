
const hamburger = document.getElementById("hamburger");
const navbarMenu = document.getElementById("navbarMenu");

if (hamburger && navbarMenu) {

    // Toggle hamburger menu
    hamburger.addEventListener("click", () => {

        const isOpen = navbarMenu.classList.toggle("active");

        hamburger.classList.toggle("active", isOpen);

        hamburger.setAttribute("aria-expanded", isOpen);

        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Menü bezárása" : "Menü megnyitása"
        );
    });

    // Close menu after clicking a link
    navbarMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbarMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Menü megnyitása");

        });

    });

    // Close menu with Escape
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navbarMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Menü megnyitása");

        }

    });

    // Close menu when switching back to desktop layout
    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navbarMenu.classList.remove("active");
            hamburger.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");
            hamburger.setAttribute("aria-label", "Menü megnyitása");

        }

    });

}
