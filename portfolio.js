
const STORAGE_KEY = "pathfinderStudentPortfolio";
const PROFILE_KEY = "pathfinderPortfolioProfile";

const projectForm = document.getElementById("projectForm");

const projectTitle = document.getElementById("projectTitle");
const projectCategory = document.getElementById("projectCategory");
const projectStatus = document.getElementById("projectStatus");
const projectDescription = document.getElementById("projectDescription");
const projectTechnologies = document.getElementById("projectTechnologies");
const githubLink = document.getElementById("githubLink");
const demoLink = document.getElementById("demoLink");

const editingProjectId = document.getElementById("editingProjectId");
const saveProjectBtn = document.getElementById("saveProjectBtn");
const cancelEdit = document.getElementById("cancelEdit");
const formMessage = document.getElementById("formMessage");

const portfolioProjectGrid = document.getElementById("portfolioProjectGrid");
const emptyPortfolio = document.getElementById("emptyPortfolio");

const totalProjects = document.getElementById("totalProjects");
const totalTechnologies = document.getElementById("totalTechnologies");
const completedProjects = document.getElementById("completedProjects");
const projectResultCount = document.getElementById("projectResultCount");

const portfolioName = document.getElementById("portfolioName");
const portfolioSubtitle = document.getElementById("portfolioSubtitle");

let activeFilter = "All";


// Read projects safely
function getProjects() {
    try {
        const projects = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(projects) ? projects : [];
    } catch {
        return [];
    }
}


// Save projects
function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}


// Read portfolio introduction
function getProfile() {
    try {
        return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {
            name: "My Portfolio",
            subtitle: "Engineering student | Building and experimenting"
        };
    } catch {
        return {
            name: "My Portfolio",
            subtitle: "Engineering student | Building and experimenting"
        };
    }
}


// Display portfolio introduction
function renderProfile() {
    const profile = getProfile();

    portfolioName.textContent = profile.name;
    portfolioSubtitle.textContent = profile.subtitle;
}


// Update portfolio introduction
document.getElementById("editPortfolioName").addEventListener("click", () => {
    const current = getProfile();

    const name = prompt("Enter your portfolio title:", current.name);

    if (name === null) return;

    if (!name.trim()) {
        alert("Please enter a title.");
        return;
    }

    const subtitle = prompt(
        "Enter a short introduction:",
        current.subtitle
    );

    if (subtitle === null) return;

    const updatedProfile = {
        name: name.trim().slice(0, 60),
        subtitle: subtitle.trim().slice(0, 120)
    };

    localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));

    renderProfile();
});


// Check optional links
function validateOptionalLink(value, label) {
    if (!value.trim()) return true;

    try {
        const url = new URL(value);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            throw new Error();
        }

        return true;

    } catch {
        formMessage.textContent =
            `${label} must be a valid http or https link.`;

        return false;
    }
}


// Clear form
function resetForm() {
    projectForm.reset();

    editingProjectId.value = "";

    saveProjectBtn.textContent = "+ Add project";

    cancelEdit.hidden = true;

    formMessage.textContent = "";
}


// Add or update a project
projectForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = projectTitle.value.trim();
    const category = projectCategory.value;
    const status = projectStatus.value;
    const description = projectDescription.value.trim();

    const technologies = projectTechnologies.value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const github = githubLink.value.trim();
    const demo = demoLink.value.trim();

    if (!title || !category || !description || technologies.length === 0) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (!validateOptionalLink(github, "GitHub link")) return;
    if (!validateOptionalLink(demo, "Live demo link")) return;

    const projects = getProjects();

    const projectData = {
        title,
        category,
        status,
        description,
        technologies,
        github,
        demo
    };

    if (editingProjectId.value) {
        const index = projects.findIndex(
            project => project.id === editingProjectId.value
        );

        if (index !== -1) {
            projects[index] = {
                ...projects[index],
                ...projectData
            };

            formMessage.textContent = "Project updated successfully.";
        }

    } else {
        projects.unshift({
            id: crypto.randomUUID(),
            ...projectData,
            createdAt: new Date().toISOString()
        });

        formMessage.textContent = "Project added successfully.";
    }

    saveProjects(projects);

    resetForm();

    renderProjects();
    updateStats();
});


// Create a safe external link
function createExternalLink(url, label) {
    const link = document.createElement("a");

    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    return link;
}


// Create project card
function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "portfolio-project-card";

    const top = document.createElement("div");
    top.className = "project-card-top";

    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.category;

    const status = document.createElement("span");
    status.className = "project-status";
    status.textContent = project.status;

    top.append(category, status);

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const technologyContainer = document.createElement("div");
    technologyContainer.className = "project-technologies";

    project.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.textContent = technology;
        technologyContainer.appendChild(tag);
    });

    const links = document.createElement("div");
    links.className = "project-links";

    if (project.github) {
        links.appendChild(
            createExternalLink(project.github, "GitHub ↗")
        );
    }

    if (project.demo) {
        links.appendChild(
            createExternalLink(project.demo, "Live demo ↗")
        );
    }

    const actions = document.createElement("div");
    actions.className = "project-card-actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
        editProject(project.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-project-btn";

    deleteButton.addEventListener("click", () => {
        deleteProject(project.id);
    });

    actions.append(editButton, deleteButton);

    card.append(
        top,
        title,
        description,
        technologyContainer,
        links,
        actions
    );

    return card;
}


// Display projects
function renderProjects() {
    const projects = getProjects();

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(project => project.category === activeFilter);

    portfolioProjectGrid.innerHTML = "";

    filteredProjects.forEach(project => {
        portfolioProjectGrid.appendChild(createProjectCard(project));
    });

    projectResultCount.textContent =
        `${filteredProjects.length} projects`;

    emptyPortfolio.hidden = filteredProjects.length !== 0;

    if (projects.length > 0 && filteredProjects.length === 0) {
        emptyPortfolio.querySelector("h3").textContent =
            "No projects in this category.";

        emptyPortfolio.querySelector("p").textContent =
            "Try selecting another category.";
    } else {
        emptyPortfolio.querySelector("h3").textContent =
            "Your project collection starts here.";

        emptyPortfolio.querySelector("p").textContent =
            "Add your first project using the form above.";
    }
}


// Edit project
function editProject(id) {
    const project = getProjects().find(item => item.id === id);

    if (!project) return;

    projectTitle.value = project.title;
    projectCategory.value = project.category;
    projectStatus.value = project.status;
    projectDescription.value = project.description;
    projectTechnologies.value = project.technologies.join(", ");
    githubLink.value = project.github || "";
    demoLink.value = project.demo || "";

    editingProjectId.value = project.id;

    saveProjectBtn.textContent = "Save changes";
    cancelEdit.hidden = false;

    formMessage.textContent = "Editing your selected project.";

    projectForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Delete project
function deleteProject(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    const projects = getProjects().filter(
        project => project.id !== id
    );

    saveProjects(projects);

    if (editingProjectId.value === id) {
        resetForm();
    }

    renderProjects();
    updateStats();
}


// Cancel editing
cancelEdit.addEventListener("click", resetForm);


// Filter projects
document.querySelectorAll(".portfolio-filter").forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;

        document.querySelectorAll(".portfolio-filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderProjects();
    });
});


// Update statistics
function updateStats() {
    const projects = getProjects();

    const allTechnologies = new Set();

    projects.forEach(project => {
        project.technologies.forEach(technology => {
            allTechnologies.add(technology.toLowerCase());
        });
    });

    const completed = projects.filter(
        project => project.status === "Completed"
    ).length;

    totalProjects.textContent = projects.length;
    totalTechnologies.textContent = allTechnologies.size;
    completedProjects.textContent = completed;
}


// Initial setup
renderProfile();
renderProjects();
updateStats();
