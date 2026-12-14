
const reminderContainer = document.getElementById("reminderList");
const reminderCount = document.getElementById("reminderCount");
const reminderSummary = document.getElementById("reminderSummary");

const STORAGE_KEY = "pathfinderOpportunityTracker";

function getOpportunities() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Could not read opportunity tracker:", error);
        return [];
    }
}

function getDeadlineStatus(deadline) {
    if (!deadline) return "No deadline";

    // Use local calendar dates to avoid timezone-related date shifts.
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(`${deadline}T00:00:00`);
    if (Number.isNaN(dueDate.getTime())) return "No deadline";

    const difference = Math.round(
        (dueDate - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Overdue";
    if (difference === 0) return "Due today";
    if (difference <= 7) return "Due soon";

    return "Upcoming";
}

function formatDate(dateString) {
    if (!dateString) return "No deadline set";

    const date = new Date(`${dateString}T00:00:00`);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function createReminderCard(opportunity, status) {
    const card = document.createElement("article");
    card.className = "reminder-card";

    const details = document.createElement("div");
    details.className = "reminder-details";

    const title = document.createElement("h3");
    title.textContent = opportunity.title || "Untitled opportunity";

    const organisation = document.createElement("p");
    organisation.textContent =
        opportunity.organisation || opportunity.type || "Opportunity";

    const date = document.createElement("p");
    date.className = "reminder-date";
    date.textContent = formatDate(opportunity.deadline);

    const badge = document.createElement("span");
    badge.className = `reminder-badge ${status
        .toLowerCase()
        .replaceAll(" ", "-")}`;
    badge.textContent = status;

    details.append(title, organisation, date);
    card.append(details, badge);

    return card;
}

function loadReminders() {
    if (!reminderContainer) return;

    const opportunities = getOpportunities();

    const reminders = opportunities
        .filter(item => item && item.deadline)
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

    reminderContainer.replaceChildren();

    const urgentCount = reminders.filter(item =>
        ["Overdue", "Due today", "Due soon"].includes(item.reminderStatus)
    ).length;

    if (reminderCount) {
        reminderCount.textContent = urgentCount;
    }

    if (reminderSummary) {
        reminderSummary.textContent = reminders.length
            ? `${urgentCount} deadline${urgentCount === 1 ? "" : "s"} need attention.`
            : "You're all caught up. Add opportunities with deadlines to track them here.";
    }

    if (reminders.length === 0) {
        const empty = document.createElement("p");
        empty.className = "reminder-empty";
        empty.textContent =
            "No deadlines to show yet. Add an opportunity and its deadline in your Opportunity Tracker.";
        reminderContainer.appendChild(empty);
        return;
    }

    reminders.forEach(item => {
        reminderContainer.appendChild(
            createReminderCard(item, item.reminderStatus)
        );
    });
}

loadReminders();

// Refresh when the user returns to the dashboard tab.
window.addEventListener("focus", loadReminders);
window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) loadReminders();
});
