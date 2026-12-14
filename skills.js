
const skills = [
    {
        id: 1,
        name: "Python",
        category: "Programming",
        level: "Beginner",
        description: "Learn programming fundamentals, functions, loops and problem solving.",
        resource: "https://docs.python.org/3/tutorial/"
    },
    {
        id: 2,
        name: "Java",
        category: "Programming",
        level: "Beginner",
        description: "Understand object-oriented programming and Java fundamentals.",
        resource: "https://dev.java/learn/"
    },
    {
        id: 3,
        name: "Data Structures & Algorithms",
        category: "Programming",
        level: "Intermediate",
        description: "Practise arrays, linked lists, stacks, queues and algorithms.",
        resource: "https://www.geeksforgeeks.org/data-structures/"
    },
    {
        id: 4,
        name: "Machine Learning",
        category: "AI & Data",
        level: "Intermediate",
        description: "Explore data, model training, predictions and machine learning concepts.",
        resource: "https://www.kaggle.com/learn/intro-to-machine-learning"
    },
    {
        id: 5,
        name: "Data Analysis",
        category: "AI & Data",
        level: "Beginner",
        description: "Learn to organise, analyse and interpret data using Python.",
        resource: "https://www.kaggle.com/learn/pandas"
    },
    {
        id: 6,
        name: "Computer Vision",
        category: "AI & Data",
        level: "Intermediate",
        description: "Understand how computers process and interpret images.",
        resource: "https://opencv.org/"
    },
    {
        id: 7,
        name: "HTML & CSS",
        category: "Web Development",
        level: "Beginner",
        description: "Build the structure and visual design of websites.",
        resource: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    },
    {
        id: 8,
        name: "JavaScript",
        category: "Web Development",
        level: "Beginner",
        description: "Make websites interactive using JavaScript.",
        resource: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
    },
    {
        id: 9,
        name: "React",
        category: "Web Development",
        level: "Intermediate",
        description: "Build interactive user interfaces using reusable components.",
        resource: "https://react.dev/learn"
    },
    {
        id: 10,
        name: "Digital Electronics",
        category: "Electronics",
        level: "Beginner",
        description: "Understand logic gates, Boolean algebra and digital circuits.",
        resource: "https://learn.sparkfun.com/"
    },
    {
        id: 11,
        name: "Arduino & Embedded Systems",
        category: "Electronics",
        level: "Beginner",
        description: "Explore microcontrollers, sensors and hardware projects.",
        resource: "https://docs.arduino.cc/"
    },
    {
        id: 12,
        name: "Git & GitHub",
        category: "Tools",
        level: "Beginner",
        description: "Learn version control and manage your coding projects.",
        resource: "https://skills.github.com/"
    }
];

const skillsGrid = document.getElementById("skillsGrid");
const skillSearch = document.getElementById("skillSearch");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");

const skillsResultCount = document.getElementById("skillsResultCount");
const noSkillsFound = document.getElementById("noSkillsFound");

const skillsProgressCount = document.getElementById("skillsProgressCount");
const skillsProgressPercent = document.getElementById("skillsProgressPercent");
const skillsProgressBar = document.getElementById("skillsProgressBar");
const skillsProgressMessage = document.getElementById("skillsProgressMessage");

const STORAGE_KEY = "pathfinderSkillStatuses";


// Get saved skill statuses
function getSkillStatuses() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}


// Get status for a particular skill
function getSkillStatus(id) {
    const statuses = getSkillStatuses();

    return statuses[id] || "Not Started";
}


// Save a skill status
function saveSkillStatus(id, status) {
    const statuses = getSkillStatuses();

    statuses[id] = status;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));

    renderSkills();
    updateProgress();
}


// Create a skill card
function createSkillCard(skill) {
    const status = getSkillStatus(skill.id);

    const card = document.createElement("article");
    card.className = "skill-card";

    const top = document.createElement("div");
    top.className = "skill-card-top";

    const category = document.createElement("span");
    category.className = "skill-category";
    category.textContent = skill.category;

    const level = document.createElement("span");
    level.className = "skill-level";
    level.textContent = skill.level;

    top.append(category, level);

    const title = document.createElement("h3");
    title.textContent = skill.name;

    const description = document.createElement("p");
    description.textContent = skill.description;

    const resourceLink = document.createElement("a");
    resourceLink.href = skill.resource;
    resourceLink.target = "_blank";
    resourceLink.rel = "noopener noreferrer";
    resourceLink.className = "skill-resource";
    resourceLink.textContent = "Learning resource ↗";

    const statusLabel = document.createElement("label");
    statusLabel.className = "skill-status-label";
    statusLabel.textContent = "Your status";

    const select = document.createElement("select");
    select.className = "skill-status-select";

    const options = [
        "Not Started",
        "In Progress",
        "Completed"
    ];

    options.forEach(option => {
        const optionElement = document.createElement("option");

        optionElement.value = option;
        optionElement.textContent = option;

        if (option === status) {
            optionElement.selected = true;
        }

        select.appendChild(optionElement);
    });

    select.addEventListener("change", () => {
        saveSkillStatus(skill.id, select.value);
    });

    card.append(
        top,
        title,
        description,
        resourceLink,
        statusLabel,
        select
    );

    return card;
}


// Display filtered skills
function renderSkills() {
    const searchText = skillSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    const filteredSkills = skills.filter(skill => {
        const matchesSearch =
            skill.name.toLowerCase().includes(searchText) ||
            skill.description.toLowerCase().includes(searchText) ||
            skill.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            skill.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            getSkillStatus(skill.id) === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    skillsGrid.innerHTML = "";

    filteredSkills.forEach(skill => {
        skillsGrid.appendChild(createSkillCard(skill));
    });

    skillsResultCount.textContent =
        `${filteredSkills.length} skills`;

    noSkillsFound.hidden = filteredSkills.length !== 0;
}


// Update overall progress
function updateProgress() {
    const completed = skills.filter(skill =>
        getSkillStatus(skill.id) === "Completed"
    ).length;

    const percentage = Math.round(
        (completed / skills.length) * 100
    );

    skillsProgressCount.textContent =
        `${completed} / ${skills.length}`;

    skillsProgressPercent.textContent = `${percentage}%`;

    skillsProgressBar.style.width = `${percentage}%`;

    if (completed === skills.length) {
        skillsProgressMessage.textContent =
            "All skills completed. Keep building on what you've learned!";
    } else if (completed === 0) {
        skillsProgressMessage.textContent =
            "Start exploring and build your skill set.";
    } else {
        skillsProgressMessage.textContent =
            `${skills.length - completed} skills left to complete. Keep going!`;
    }
}


// Search and filters
skillSearch.addEventListener("input", renderSkills);

categoryFilter.addEventListener("change", renderSkills);

statusFilter.addEventListener("change", renderSkills);


// Initial page setup
renderSkills();
updateProgress();
