
const STORAGE_KEY = "pathfinderOpportunityTracker";

const form = document.getElementById("opportunityForm");

const titleInput = document.getElementById("opportunityTitle");
const typeInput = document.getElementById("opportunityType");
const organisationInput = document.getElementById("opportunityOrganisation");
const deadlineInput = document.getElementById("opportunityDeadline");
const statusInput = document.getElementById("opportunityStatus");
const linkInput = document.getElementById("opportunityLink");
const notesInput = document.getElementById("opportunityNotes");

const editingIdInput = document.getElementById("editingOpportunityId");

const saveButton = document.getElementById("saveOpportunityBtn");
const cancelButton = document.getElementById("cancelOpportunityEdit");
const formMessage = document.getElementById("opportunityFormMessage");

const opportunityList = document.getElementById("opportunityList");
const emptyMessage = document.getElementById("emptyOpportunities");

const searchInput = document.getElementById("opportunitySearch");
const typeFilter = document.getElementById("opportunityTypeFilter");
const statusFilter = document.getElementById("opportunityStatusFilter");

let activeSearch = "";


// Read saved opportunities
function getOpportunities() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}


// Save opportunities
function saveOpportunities(opportunities) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));
}


// Validate an optional URL
function isValidOptionalUrl(value) {
    if (!value.trim()) return true;

    try {
        const url = new URL(value);

        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}


// Get deadline information
function getDeadlineInfo(deadline, status) {
    if (!deadline) {
        return {
            text: "No deadline added",
            className: "deadline-none"
        };
    }

    if (status === "Applied" || status === "Shortlisted" || status === "Rejected") {
        return {
            text: `Deadline: ${formatDate(deadline)}`,
            className: "deadline-normal"
        };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineDate = new Date(`${deadline}T00:00:00`);
    const difference = Math.ceil(
        (deadlineDate - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
        return {
            text: `Deadline passed: ${formatDate(deadline)}`,
            className: "deadline-overdue"
        };
    }

    if (difference === 0) {
        return {
            text: "Deadline is today",
            className: "deadline-soon"
        };
    }

    if (difference <= 7) {
        return {
            text: `${difference} days left`,
            className: "deadline-soon"
        };
    }

    return {
        text: `Deadline: ${formatDate(deadline)}`,
        className: "deadline-normal"
    };
}


// Format dates
function formatDate(date) {
    if (!date) return "Not specified";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Invalid date";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// Reset form
function resetForm() {
    form.reset();

    editingIdInput.value = "";

    saveButton.textContent = "+ Save opportunity";

    cancelButton.hidden = true;

    formMessage.textContent = "";
}


// Add or edit an opportunity
form.addEventListener("submit", event => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const type = typeInput.value;
    const organisation = organisationInput.value.trim();
    const deadline = deadlineInput.value;
    const status = statusInput.value;
    const link = linkInput.value.trim();
    const notes = notesInput.value.trim();

    if (!title || !type || !status) {
        formMessage.textContent = "Please complete all required fields.";
        return;
    }

    if (!isValidOptionalUrl(link)) {
        formMessage.textContent =
            "Please enter a valid application link beginning with http:// or https://.";
        return;
    }

    const opportunities = getOpportunities();

    const opportunityData = {
        title,
        type,
        organisation,
        deadline,
        status,
        link,
        notes
    };

    if (editingIdInput.value) {
        const index = opportunities.findIndex(
            item => item.id === editingIdInput.value
        );

        if (index !== -1) {
            opportunities[index] = {
                ...opportunities[index],
                ...opportunityData,
                updatedAt: new Date().toISOString()
            };
        }

        formMessage.textContent = "Opportunity updated successfully.";

    } else {
        opportunities.unshift({
            id: crypto.randomUUID(),
            ...opportunityData,
            createdAt: new Date().toISOString()
        });

        formMessage.textContent = "Opportunity saved successfully.";
    }

    saveOpportunities(opportunities);

    resetForm();
    renderOpportunities();
    updateOpportunityStats();
});


// Create a safe external link
function createApplicationLink(url) {
    const link = document.createElement("a");

    link.href = url;
    link.textContent = "View opportunity ↗";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "opportunity-card-link";

    return link;
}


// Create an opportunity card
function createOpportunityCard(opportunity) {
    const card = document.createElement("article");
    card.className = "opportunity-card";

    const top = document.createElement("div");
    top.className = "opportunity-card-top";

    const type = document.createElement("span");
    type.className = "opportunity-type-tag";
    type.textContent = opportunity.type;

    const status = document.createElement("span");
    status.className = "opportunity-status-tag";
    status.textContent = opportunity.status;

    top.append(type, status);

    const title = document.createElement("h3");
    title.textContent = opportunity.title;

    const organisation = document.createElement("p");
    organisation.className = "opportunity-organisation";
    organisation.textContent =
        opportunity.organisation || "Organisation not specified";

    const deadline = document.createElement("p");
    const deadlineInfo = getDeadlineInfo(
        opportunity.deadline,
        opportunity.status
    );

    deadline.className = `opportunity-deadline ${deadlineInfo.className}`;
    deadline.textContent = deadlineInfo.text;

    const notes = document.createElement("p");
    notes.className = "opportunity-notes";
    notes.textContent = opportunity.notes || "No notes added.";

    const actions = document.createElement("div");
    actions.className = "opportunity-card-actions";

    if (opportunity.link) {
        actions.appendChild(createApplicationLink(opportunity.link));
    }

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
        editOpportunity(opportunity.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-opportunity-btn";

    deleteButton.addEventListener("click", () => {
        deleteOpportunity(opportunity.id);
    });

    actions.append(editButton, deleteButton);

    card.append(
        top,
        title,
        organisation,
        deadline,
        notes,
        actions
    );

    return card;
}


// Search and filter opportunities
function renderOpportunities() {
    const opportunities = getOpportunities();

    const selectedType = typeFilter.value;
    const selectedStatus = statusFilter.value;

    const filtered = opportunities.filter(opportunity => {
        const searchableText = [
            opportunity.title,
            opportunity.organisation,
            opportunity.type,
            opportunity.notes
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(activeSearch);
        const matchesType =
            selectedType === "All" || opportunity.type === selectedType;

        const matchesStatus =
            selectedStatus === "All" || opportunity.status === selectedStatus;

        return matchesSearch && matchesType && matchesStatus;
    });

    opportunityList.innerHTML = "";

    filtered.forEach(opportunity => {
        opportunityList.appendChild(
            createOpportunityCard(opportunity)
        );
    });

    document.getElementById("opportunityResultCount").textContent =
        `${filtered.length} opportunities`;

    emptyMessage.hidden = filtered.length !== 0;

    if (opportunities.length > 0 && filtered.length === 0) {
        emptyMessage.querySelector("h3").textContent =
            "No matching opportunities found.";

        emptyMessage.querySelector("p").textContent =
            "Try changing your search or filters.";
    } else {
        emptyMessage.querySelector("h3").textContent =
            "Your opportunity tracker is ready.";

        emptyMessage.querySelector("p").textContent =
            "Add your first opportunity using the form above.";
    }
}


// Edit an opportunity
function editOpportunity(id) {
    const opportunity = getOpportunities().find(
        item => item.id === id
    );

    if (!opportunity) return;

    titleInput.value = opportunity.title;
    typeInput.value = opportunity.type;
    organisationInput.value = opportunity.organisation || "";
    deadlineInput.value = opportunity.deadline || "";
    statusInput.value = opportunity.status;
    linkInput.value = opportunity.link || "";
    notesInput.value = opportunity.notes || "";

    editingIdInput.value = opportunity.id;

    saveButton.textContent = "Save changes";
    cancelButton.hidden = false;

    formMessage.textContent = "Editing your selected opportunity.";

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Delete an opportunity
function deleteOpportunity(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this opportunity?"
    );

    if (!confirmed) return;

    const opportunities = getOpportunities().filter(
        item => item.id !== id
    );

    saveOpportunities(opportunities);

    if (editingIdInput.value === id) {
        resetForm();
    }

    renderOpportunities();
    updateOpportunityStats();
}


// Cancel editing
cancelButton.addEventListener("click", resetForm);


// Search
searchInput.addEventListener("input", () => {
    activeSearch = searchInput.value.toLowerCase().trim();
    renderOpportunities();
});


// Filters
typeFilter.addEventListener("change", renderOpportunities);
statusFilter.addEventListener("change", renderOpportunities);


// Update dashboard statistics
function updateOpportunityStats() {
    const opportunities = getOpportunities();

    const applied = opportunities.filter(item =>
        item.status === "Applied"
    ).length;

    const shortlisted = opportunities.filter(item =>
        item.status === "Shortlisted"
    ).length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = opportunities.filter(item => {
        if (
            !item.deadline ||
            item.status === "Applied" ||
            item.status === "Shortlisted" ||
            item.status === "Rejected"
        ) {
            return false;
        }

        const deadline = new Date(`${item.deadline}T00:00:00`);

        return deadline >= today;
    }).length;

    document.getElementById("totalOpportunities").textContent =
        opportunities.length;

    document.getElementById("appliedOpportunities").textContent =
        applied;

    document.getElementById("upcomingDeadlines").textContent =
        upcoming;

    document.getElementById("shortlistedOpportunities").textContent =
        shortlisted;
}


// Initial setup
renderOpportunities();
updateOpportunityStats();
