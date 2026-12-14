
// ========================================
// PATHFINDER - PROJECT DISCOVERY
// ========================================

const searchInput = document.getElementById("projectSearch");

const levelFilter = document.getElementById("levelFilter");

const domainFilter = document.getElementById("domainFilter");

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

const projectCount = document.getElementById("projectCount");

const noProjects = document.getElementById("noProjects");

let selectedLevel = "all";


// FILTER PROJECTS

function filterProjects() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedDomain = domainFilter.value;

    let visibleCount = 0;

    projectCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        const description = card.querySelectorAll("p")[1].textContent.toLowerCase();

        const skills = card.querySelector(".project-skills").textContent.toLowerCase();

        const level = card.dataset.level;

        const domain = card.dataset.domain;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText) ||
            skills.includes(searchText);

        const matchesLevel =
            selectedLevel === "all" || level === selectedLevel;

        const matchesDomain =
            selectedDomain === "all" || domain === selectedDomain;

        const shouldDisplay =
            matchesSearch && matchesLevel && matchesDomain;

        card.hidden = !shouldDisplay;

        if (shouldDisplay) {
            visibleCount++;
        }

    });

    projectCount.textContent =
        `Showing ${visibleCount} of ${projectCards.length} projects`;

    noProjects.hidden = visibleCount !== 0;

}


// SEARCH

searchInput.addEventListener("input", filterProjects);


// DOMAIN FILTER

domainFilter.addEventListener("change", filterProjects);


// DIFFICULTY DROPDOWN

levelFilter.addEventListener("change", () => {

    selectedLevel = levelFilter.value;

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === selectedLevel
        );

    });

    filterProjects();

});


// DIFFICULTY BUTTONS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedLevel = button.dataset.filter;

        levelFilter.value = selectedLevel;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProjects();

    });

});


// INITIALISE

filterProjects();
