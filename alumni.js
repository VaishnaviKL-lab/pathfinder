
import { supabase } from "./supabase-config.js";

const mentorGrid = document.getElementById("mentorGrid");
const mentorSearch = document.getElementById("mentorSearch");
const mentorCount = document.getElementById("mentorCount");
const mentorStatus = document.getElementById("mentorStatus");
const mentorEmpty = document.getElementById("mentorEmpty");
const filterButtons = document.querySelectorAll(".mentor-filter");

let mentors = [];
let selectedDomain = "all";

// Load mentor profiles from Supabase.
async function loadMentors() {

    mentorStatus.textContent = "Loading mentor profiles...";

    const { data, error } = await supabase
        .from("mentors")
        .select("*")
        .eq("active", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Mentor loading error:", error);

        mentorStatus.textContent =
            "Unable to load mentors. Please try again.";

        mentorCount.textContent = "0 mentors";
        return;
    }

    mentors = data || [];

    mentorStatus.textContent =
        mentors.length > 0
            ? "Explore the available mentor profiles."
            : "No mentor profiles have been added yet.";

    filterMentors();
}

// Create mentor cards.
function createMentorCard(mentor) {

    const card = document.createElement("article");
    card.className = "mentor-card";

    const avatar = document.createElement("div");
    avatar.className = "mentor-avatar";

    avatar.textContent = mentor.name
        .split(" ")
        .map(word => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const domain = document.createElement("span");
    domain.className = "news-category";
    domain.textContent = mentor.domain;

    const name = document.createElement("h3");
    name.textContent = mentor.name;

    const role = document.createElement("p");
    role.className = "mentor-role";
    role.textContent = mentor.role;

    const bio = document.createElement("p");
    bio.className = "mentor-bio";
    bio.textContent = mentor.bio;

    const expertise = document.createElement("p");
    expertise.className = "mentor-expertise";
    expertise.textContent = "Expertise: " + mentor.expertise;

    const messageLabel = document.createElement("label");
    messageLabel.textContent = "Your introduction";

    const message = document.createElement("textarea");
    message.placeholder =
        "Introduce yourself and explain what guidance you're looking for...";

    message.maxLength = 500;
    message.rows = 3;

    const button = document.createElement("button");
    button.className = "primary-btn mentor-request-btn";
    button.textContent = "Request mentorship";

    const feedback = document.createElement("p");
    feedback.className = "mentor-feedback";

    button.addEventListener("click", async () => {

        const introduction = message.value.trim();

        if (!introduction) {
            feedback.textContent =
                "Please write a short introduction first.";
            return;
        }

        button.disabled = true;
        button.textContent = "Sending...";

        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            feedback.textContent =
                "Please log in to send a mentorship request.";

            button.disabled = false;
            button.textContent = "Request mentorship";
            return;
        }

        const { error } = await supabase
            .from("mentor_requests")
            .insert({
                student_id: user.id,
                mentor_id: mentor.id,
                message: introduction
            });

        if (error) {
            console.error("Request error:", error);

            feedback.textContent =
                "Unable to send your request. Please try again.";

            button.disabled = false;
            button.textContent = "Request mentorship";
            return;
        }

        feedback.textContent =
            "Your request has been submitted successfully!";

        message.disabled = true;
        button.textContent = "Request submitted";

    });

    card.append(
        avatar,
        domain,
        name,
        role,
        bio,
        expertise,
        messageLabel,
        message,
        button,
        feedback
    );

    return card;
}

// Search and filter mentors.
function filterMentors() {

    const searchText = mentorSearch.value.toLowerCase();

    const filtered = mentors.filter(mentor => {

        const matchesDomain =
            selectedDomain === "all" ||
            mentor.domain === selectedDomain;

        const searchableText = [
            mentor.name,
            mentor.role,
            mentor.domain,
            mentor.bio,
            mentor.expertise
        ].join(" ").toLowerCase();

        return matchesDomain &&
            searchableText.includes(searchText);

    });

    mentorGrid.replaceChildren(
        ...filtered.map(createMentorCard)
    );

    mentorCount.textContent =
        `${filtered.length} ${filtered.length === 1 ? "mentor" : "mentors"}`;

    mentorEmpty.style.display =
        filtered.length === 0 ? "block" : "none";
}

// Search listener.
mentorSearch.addEventListener("input", filterMentors);

// Domain filter listeners.
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedDomain = button.dataset.domain;

        filterMentors();

    });

});

// Initial load.
loadMentors();