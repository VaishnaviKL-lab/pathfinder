
import { supabase } from "./supabase-config.js";

const savedGrid = document.getElementById("savedGrid");
const savedSearch = document.getElementById("savedSearch");
const statusFilter = document.getElementById("statusFilter");
const savedStatus = document.getElementById("savedStatus");
const savedCount = document.getElementById("savedCount");
const savedEmpty = document.getElementById("savedEmpty");

let opportunities = [];


// Check login and load saved opportunities.
async function loadSavedOpportunities() {

    savedStatus.textContent = "Loading your saved opportunities...";

    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError || !user) {
        savedStatus.textContent =
            "Please log in to view your saved opportunities.";

        savedGrid.replaceChildren();
        savedEmpty.style.display = "none";
        savedCount.textContent = "0 saved";
        return;
    }

    const { data, error } = await supabase
        .from("saved_opportunities")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error);

        savedStatus.textContent =
            "Unable to load saved opportunities.";

        return;
    }

    opportunities = data || [];

    savedStatus.textContent =
        "Your saved opportunities are up to date.";

    updateStats();
    renderOpportunities();
}


// Update dashboard statistics.
function updateStats() {

    document.getElementById("totalCount").textContent =
        opportunities.length;

    document.getElementById("interestedCount").textContent =
        opportunities.filter(item =>
            item.status === "Interested"
        ).length;

    document.getElementById("appliedCount").textContent =
        opportunities.filter(item =>
            item.status === "Applied"
        ).length;

    document.getElementById("shortlistedCount").textContent =
        opportunities.filter(item =>
            item.status === "Shortlisted"
        ).length;

    savedCount.textContent =
        `${opportunities.length} saved`;
}


// Create an opportunity card.
function createOpportunityCard(item) {

    const card = document.createElement("article");
    card.className = "saved-card";

    const category = document.createElement("span");
    category.className = "news-category";
    category.textContent = item.category.toUpperCase();

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const source = document.createElement("p");
    source.className = "saved-source";
    source.textContent = item.source || "Unknown source";

    const date = document.createElement("p");
    date.className = "saved-date";
    date.textContent = item.published_at
        ? new Date(item.published_at).toLocaleDateString()
        : "Publication date unavailable";

    const statusLabel = document.createElement("label");
    statusLabel.textContent = "Application status";

    const status = document.createElement("select");
    status.className = "saved-select";

    [
        "Interested",
        "Applied",
        "Shortlisted",
        "Completed"
    ].forEach(value => {

        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;

        if (item.status === value) {
            option.selected = true;
        }

        status.appendChild(option);

    });

    status.addEventListener("change", async () => {

        status.disabled = true;

        const { error } = await supabase
            .from("saved_opportunities")
            .update({
                status: status.value,
                updated_at: new Date().toISOString()
            })
            .eq("id", item.id);

        if (error) {
            console.error(error);
            savedStatus.textContent = "Unable to update status.";
            status.value = item.status;
        } else {
            item.status = status.value;
            savedStatus.textContent = "Application status updated.";
            updateStats();
        }

        status.disabled = false;

    });


    const notesLabel = document.createElement("label");
    notesLabel.textContent = "Personal notes";

    const notes = document.createElement("textarea");
    notes.className = "saved-notes";
    notes.placeholder = "Add deadlines, reminders or your thoughts...";
    notes.value = item.notes || "";
    notes.maxLength = 2000;
    notes.rows = 3;

    const saveNotes = document.createElement("button");
    saveNotes.className = "secondary-btn";
    saveNotes.textContent = "Save notes";

    saveNotes.addEventListener("click", async () => {

        saveNotes.disabled = true;
        saveNotes.textContent = "Saving...";

        const { error } = await supabase
            .from("saved_opportunities")
            .update({
                notes: notes.value.trim(),
                updated_at: new Date().toISOString()
            })
            .eq("id", item.id);

        if (error) {
            console.error(error);
            savedStatus.textContent = "Unable to save notes.";
        } else {
            item.notes = notes.value.trim();
            savedStatus.textContent = "Notes saved successfully.";
        }

        saveNotes.disabled = false;
        saveNotes.textContent = "Save notes";

    });


    const actions = document.createElement("div");
    actions.className = "saved-actions";

    const readLink = document.createElement("a");
    readLink.href = item.link;
    readLink.target = "_blank";
    readLink.rel = "noopener noreferrer";
    readLink.textContent = "Open opportunity →";

    const removeButton = document.createElement("button");
    removeButton.className = "remove-saved";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", async () => {

        if (!confirm("Remove this saved opportunity?")) {
            return;
        }

        removeButton.disabled = true;

        const { error } = await supabase
            .from("saved_opportunities")
            .delete()
            .eq("id", item.id);

        if (error) {
            console.error(error);
            savedStatus.textContent = "Unable to remove opportunity.";
            removeButton.disabled = false;
            return;
        }

        opportunities = opportunities.filter(
            opportunity => opportunity.id !== item.id
        );

        updateStats();
        renderOpportunities();

        savedStatus.textContent = "Opportunity removed.";

    });


    actions.append(readLink, removeButton);

    card.append(
        category,
        heading,
        source,
        date,
        statusLabel,
        status,
        notesLabel,
        notes,
        saveNotes,
        actions
    );

    return card;
}


// Render filtered cards.
function renderOpportunities() {

    const searchText = savedSearch.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filtered = opportunities.filter(item => {

        const matchesSearch =
            item.title.toLowerCase().includes(searchText) ||
            (item.source || "").toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "all" ||
            item.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    savedGrid.replaceChildren(
        ...filtered.map(createOpportunityCard)
    );

    savedEmpty.style.display =
        opportunities.length === 0 ? "block" : "none";

    if (opportunities.length > 0 && filtered.length === 0) {
        savedStatus.textContent =
            "No opportunities match your search or filter.";
    }

}


// Search and filters.
savedSearch.addEventListener("input", renderOpportunities);

statusFilter.addEventListener("change", renderOpportunities);


// Start.
loadSavedOpportunities();
