
import { supabase } from "./supabase-config.js";

// ========================================
// DASHBOARD ELEMENTS
// ========================================

const welcomeName = document.getElementById("welcomeName");
const studentFullName = document.getElementById("studentFullName");
const studentEmail = document.getElementById("studentEmail");
const studentBranch = document.getElementById("studentBranch");
const studentYear = document.getElementById("studentYear");
const studentInterests = document.getElementById("studentInterests");
const dashboardAvatar = document.getElementById("dashboardAvatar");
const dashboardMessage = document.getElementById("dashboardMessage");

const roadmapCount = document.getElementById("roadmapCount");
const opportunityCount = document.getElementById("opportunityCount");
const applicationCount = document.getElementById("applicationCount");
const postCount = document.getElementById("postCount");

const roadmapPercentage = document.getElementById("roadmapPercentage");
const dashboardProgressBar = document.getElementById("dashboardProgressBar");
const roadmapSummary = document.getElementById("roadmapSummary");

const codingChallengeCount =
    document.getElementById("codingChallengeCount");

const dashboardSkillCount =
    document.getElementById("dashboardSkillCount");

const dashboardProjectCount =
    document.getElementById("dashboardProjectCount");

const recentActivity = document.getElementById("recentActivity");

// Reminder elements
const reminderContainer = document.getElementById("reminderList");
const reminderCount = document.getElementById("reminderCount");
const reminderSummary = document.getElementById("reminderSummary");


// ========================================
// SAFE LOCAL STORAGE READER
// ========================================

function readLocalData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;

    } catch (error) {
        console.error(`Could not read ${key}:`, error);
        return fallback;
    }
}


// ========================================
// CODING CHALLENGES
// ========================================

function loadCodingProgress() {
    const completed = readLocalData(
        "pathfinderPythonCompleted",
        []
    );

    const validCompleted = Array.isArray(completed)
        ? [...new Set(completed.filter(id =>
            [1, 2, 3].includes(Number(id))
        ))]
        : [];

    codingChallengeCount.textContent =
        `${validCompleted.length} / 3`;
}


// ========================================
// SKILLS HUB
// ========================================

function loadSkillProgress() {
    const skills = readLocalData(
        "pathfinderSkillStatuses",
        {}
    );

    if (
        !skills ||
        typeof skills !== "object" ||
        Array.isArray(skills)
    ) {
        dashboardSkillCount.textContent = "0";
        return;
    }

    const completedSkills = Object.values(skills).filter(
        status =>
            String(status).toLowerCase() === "completed"
    );

    dashboardSkillCount.textContent =
        completedSkills.length;
}


// ========================================
// PROJECT PORTFOLIO
// ========================================

function loadProjectProgress() {
    const projects = readLocalData(
        "pathfinderStudentPortfolio",
        []
    );

    if (!Array.isArray(projects)) {
        dashboardProjectCount.textContent = "0";
        return;
    }

    const completedProjects = projects.filter(
        project =>
            String(project.status).toLowerCase() === "completed"
    );

    dashboardProjectCount.textContent =
        completedProjects.length;
}


// ========================================
// LOAD ALL LOCAL PROGRESS
// ========================================

function loadLearningStatistics() {
    loadCodingProgress();
    loadSkillProgress();
    loadProjectProgress();
}


// ========================================
// REMINDER DATE HELPERS
// ========================================

function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function getDeadlineStatus(deadline) {
    if (!deadline) return "No deadline";

    // Expected format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(deadline)) {
        return "No deadline";
    }

    const [year, month, day] = deadline.split("-").map(Number);

    // Construct date using local calendar values.
    const dueDate = new Date(year, month - 1, day);

    // Validate the date.
    if (
        dueDate.getFullYear() !== year ||
        dueDate.getMonth() !== month - 1 ||
        dueDate.getDate() !== day
    ) {
        return "No deadline";
    }

    const today = getTodayDate();
    const todayDate = new Date(`${today}T00:00:00`);

    const difference = Math.round(
        (dueDate - todayDate) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Overdue";
    if (difference === 0) return "Due today";
    if (difference <= 7) return "Due soon";

    return "Upcoming";
}


function formatDeadline(deadline) {
    if (!deadline) return "No deadline set";

    const [year, month, day] = deadline.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return "Date unavailable";
    }

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// ========================================
// CREATE REMINDER CARD
// ========================================

function createReminderCard(opportunity, status) {
    const card = document.createElement("article");
    card.className = "reminder-card";

    const details = document.createElement("div");
    details.className = "reminder-details";

    const title = document.createElement("h3");
    title.textContent =
        opportunity.title || "Untitled opportunity";

    const organisation = document.createElement("p");
    organisation.textContent =
        opportunity.organisation ||
        opportunity.type ||
        "Opportunity";

    const date = document.createElement("p");
    date.className = "reminder-date";
    date.textContent = formatDeadline(opportunity.deadline);

    const badge = document.createElement("span");
    badge.className =
        `reminder-badge ${status.toLowerCase().replaceAll(" ", "-")}`;

    badge.textContent = status;

    details.append(title, organisation, date);
    card.append(details, badge);

    return card;
}


// ========================================
// DEADLINE REMINDERS
// ========================================

function loadReminders() {
    // Prevent errors if the reminder section isn't in the HTML.
    if (!reminderContainer || !reminderCount || !reminderSummary) {
        return;
    }

    const opportunities = readLocalData(
        "pathfinderOpportunityTracker",
        []
    );

    reminderContainer.replaceChildren();

    if (!Array.isArray(opportunities)) {
        reminderCount.textContent = "0";
        reminderSummary.textContent =
            "Your opportunity data could not be read.";

        const message = document.createElement("p");
        message.className = "reminder-empty";
        message.textContent =
            "Please check your Opportunity Tracker.";

        reminderContainer.appendChild(message);
        return;
    }

    const reminders = opportunities
        .filter(item => {
            if (!item || typeof item !== "object") return false;

            // Rejected opportunities don't need deadline reminders.
            return String(item.status || "").toLowerCase() !== "rejected";
        })
        .map(item => ({
            ...item,
            reminderStatus: getDeadlineStatus(item.deadline)
        }))
        .filter(item =>
            ["Overdue", "Due today", "Due soon", "Upcoming"]
                .includes(item.reminderStatus)
        )
        .sort((a, b) => {
            const priority = {
                "Overdue": 0,
                "Due today": 1,
                "Due soon": 2,
                "Upcoming": 3
            };

            return (
                priority[a.reminderStatus] - priority[b.reminderStatus] ||
                a.deadline.localeCompare(b.deadline)
            );
        });

    const urgentCount = reminders.filter(item =>
        ["Overdue", "Due today", "Due soon"]
            .includes(item.reminderStatus)
    ).length;

    reminderCount.textContent = urgentCount;

    if (reminders.length === 0) {
        reminderSummary.textContent =
            "No upcoming deadlines. You're all caught up!";

        const empty = document.createElement("p");
        empty.className = "reminder-empty";
        empty.textContent =
            "No deadlines to show yet. Add an opportunity and its deadline in your Opportunity Tracker.";

        reminderContainer.appendChild(empty);
        return;
    }

    reminderSummary.textContent =
        `${urgentCount} deadline${urgentCount === 1 ? "" : "s"} need attention.`;

    reminders.forEach(item => {
        reminderContainer.appendChild(
            createReminderCard(item, item.reminderStatus)
        );
    });
}


// ========================================
// MAIN DASHBOARD
// ========================================

async function loadDashboard() {
    try {
        dashboardMessage.textContent =
            "Loading your dashboard...";

        // 1. Get logged-in user

        const {
            data: { user },
            error: userError
        } = await supabase.auth.getUser();

        if (userError) throw userError;

        if (!user) {
            dashboardMessage.textContent =
                "Please log in to view your personal dashboard.";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

            return;
        }


        // 2. Load student profile

        const {
            data: profile,
            error: profileError
        } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError) throw profileError;

        const name = profile?.full_name || "Student";

        welcomeName.textContent = name.split(" ")[0];

        studentFullName.textContent = name;

        studentEmail.textContent =
            user.email || "Email unavailable";

        studentBranch.textContent =
            profile?.branch || "Branch not added";

        studentYear.textContent =
            profile?.year || "Year not added";

        const interests = profile?.interests;

        studentInterests.textContent =
            Array.isArray(interests) && interests.length
                ? interests.join(", ")
                : "Not added yet";

        dashboardAvatar.textContent =
            name.charAt(0).toUpperCase();


        // 3. Load Supabase progress

        await loadRoadmap(user.id);

        await loadOpportunities(user.id);

        await loadPosts(user.id);


        // 4. Load browser-saved progress

        loadLearningStatistics();


        // 5. Load opportunity reminders

        loadReminders();


        dashboardMessage.textContent =
            "Your dashboard is up to date.";

    } catch (error) {
        console.error("Dashboard error:", error);

        dashboardMessage.textContent =
            "Some dashboard information could not be loaded. Please refresh the page.";
    }
}


// ========================================
// ROADMAP PROGRESS
// ========================================

async function loadRoadmap(userId) {
    const {
        data,
        error
    } = await supabase
        .from("roadmap_progress")
        .select("milestone_key, completed")
        .eq("user_id", userId)
        .eq("roadmap_slug", "machine-learning-engineer");

    if (error) {
        console.error("Roadmap error:", error);

        roadmapSummary.textContent =
            "Roadmap progress is currently unavailable.";

        return;
    }

    const total = 6;

    const completed = (data || []).filter(
        item => item.completed
    ).length;

    const percentage = Math.round(
        (completed / total) * 100
    );

    roadmapCount.textContent =
        `${completed} / ${total}`;

    roadmapPercentage.textContent =
        `${percentage}%`;

    dashboardProgressBar.style.width =
        `${percentage}%`;

    roadmapSummary.textContent =
        completed === total
            ? "All milestones completed. Great work!"
            : `${total - completed} milestones remaining. Keep going!`;
}


// ========================================
// SAVED OPPORTUNITIES
// ========================================

async function loadOpportunities(userId) {
    const {
        data,
        error
    } = await supabase
        .from("saved_opportunities")
        .select("id, status")
        .eq("user_id", userId);

    if (error) {
        console.error("Opportunities error:", error);

        opportunityCount.textContent = "—";
        applicationCount.textContent = "—";

        return;
    }

    const opportunities = data || [];

    opportunityCount.textContent =
        opportunities.length;

    const applied = opportunities.filter(item =>
        ["Applied", "Shortlisted", "Completed"].includes(
            item.status
        )
    ).length;

    applicationCount.textContent = applied;
}


// ========================================
// COMMUNITY POSTS
// ========================================

async function loadPosts(userId) {
    const {
        data,
        error
    } = await supabase
        .from("posts")
        .select("id, title, category, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

    if (error) {
        console.error("Posts error:", error);

        recentActivity.textContent =
            "Community activity is currently unavailable.";

        postCount.textContent = "—";

        return;
    }

    const posts = data || [];

    postCount.textContent = posts.length;

    if (posts.length === 0) {
        recentActivity.textContent =
            "You haven't shared any community posts yet. Your first post could start a great conversation!";

        return;
    }

    recentActivity.replaceChildren();

    posts.forEach(post => {
        const item = document.createElement("div");

        item.className = "activity-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");

        title.textContent =
            post.title || "Untitled post";

        const category = document.createElement("p");

        category.textContent =
            post.category || "Community post";

        const date = document.createElement("span");

        date.textContent = post.created_at
            ? new Date(post.created_at).toLocaleDateString()
            : "";

        details.append(title, category, date);

        item.appendChild(details);

        recentActivity.appendChild(item);
    });
}


// ========================================
// REFRESH REMINDERS WHEN RETURNING
// ========================================

window.addEventListener("focus", loadReminders);

window.addEventListener("storage", event => {
    if (event.key === "pathfinderOpportunityTracker") {
        loadReminders();
    }
});


// ========================================
// INITIALISE DASHBOARD
// ========================================

loadDashboard();
