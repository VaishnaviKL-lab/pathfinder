
document.addEventListener("DOMContentLoaded", () => {

    const dropdowns = document.querySelectorAll(".nav-dropdown");

    // Allow only one dropdown to remain open
    dropdowns.forEach(dropdown => {

        dropdown.addEventListener("toggle", () => {

            if (dropdown.open) {

                dropdowns.forEach(other => {

                    if (other !== dropdown) {
                        other.open = false;
                    }

                });

            }

        });

    });


    // Close dropdowns when clicking outside
    document.addEventListener("click", event => {

        if (!event.target.closest(".nav-dropdown")) {

            dropdowns.forEach(dropdown => {
                dropdown.open = false;
            });

        }

    });


    // Close dropdowns when pressing Escape
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            dropdowns.forEach(dropdown => {
                dropdown.open = false;
            });

        }

    });

});
