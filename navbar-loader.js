
async function loadNavbar() {
    const placeholder = document.getElementById("navbar-placeholder");

    if (!placeholder) {
        console.error("Navbar placeholder was not found.");
        return;
    }

    try {
        const response = await fetch("./navbar.html");

        if (!response.ok) {
            throw new Error("Could not load navbar.html");
        }

        const navbarHTML = await response.text();

        placeholder.innerHTML = navbarHTML;

        // Highlight the current page.
        const currentPage = window.location.pathname
            .split("/")
            .pop();

        const navLinks = placeholder.querySelectorAll(
            ".nav-links a, .dropdown-menu a"
        );

        navLinks.forEach(link => {
            const linkPage = link.getAttribute("href");

            if (linkPage === currentPage) {
                link.classList.add("active");

                const dropdown = link.closest(".nav-dropdown");

                if (dropdown) {
                    dropdown.querySelector("summary")?.classList.add("active");
                }
            }
        });

        // Initialize authentication only after navbar loads.
        const authModule = await import("./home-auth.js");
        await authModule.initializeHomeAuth();

    } catch (error) {
        console.error("Navbar loading error:", error);
        placeholder.innerHTML =
            "<p>Navigation could not be loaded. Please refresh.</p>";
    }
}

loadNavbar();
