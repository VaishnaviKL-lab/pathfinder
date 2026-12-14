
import { supabase } from "./supabase-config.js";

const roadmapSlug = "machine-learning-engineer";

const milestoneKeys = [
    "python-fundamentals",
    "mathematics-statistics",
    "data-structures-algorithms",
    "machine-learning",
    "deep-learning",
    "real-projects"
];

const checkboxes = document.querySelectorAll(".step-check");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const progressMessage = document.getElementById("progressMessage");
const resetButton = document.getElementById("resetRoadmap");

let currentUser = null;

// Update the progress display
function updateProgress() {
    const completed = [...checkboxes].filter(box => box.checked).length;
    const percentage = Math.round(
        (completed / checkboxes.length) * 100
    );

    progressText.textContent = `${percentage}% Complete`;
    progressBar.style.width = `${percentage}%`;

    if (completed === checkboxes.length) {
        progressMessage.textContent =
            "Amazing! You have completed this roadmap.";
    } else {
        progressMessage.textContent =
            `${completed} of ${checkboxes.length} milestones completed.`;
    }
}

// Load saved progress
async function loadProgress() {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError || !user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user;

    const { data, error } = await supabase
        .from("roadmap_progress")
        .select("milestone_key, completed")
        .eq("user_id", currentUser.id)
        .eq("roadmap_slug", roadmapSlug);

    if (error) {
        progressMessage.textContent =
            "Could not load progress: " + error.message;
        return;
    }

    checkboxes.forEach((checkbox, index) => {
        const saved = data.find(
            item => item.milestone_key === milestoneKeys[index]
        );

        checkbox.checked = saved ? saved.completed : false;
    });

    updateProgress();
}

// Save a milestone
async function saveMilestone(checkbox, index) {
    if (!currentUser) return;

    checkbox.disabled = true;

    const { error } = await supabase
        .from("roadmap_progress")
        .upsert({
            user_id: currentUser.id,
            roadmap_slug: roadmapSlug,
            milestone_key: milestoneKeys[index],
            completed: checkbox.checked,
            updated_at: new Date().toISOString()
        }, {
            onConflict: "user_id,roadmap_slug,milestone_key"
        });

    checkbox.disabled = false;

    if (error) {
        progressMessage.textContent =
            "Could not save progress: " + error.message;
        return;
    }

    updateProgress();
    progressMessage.textContent = "Progress saved successfully!";
}

// Listen for checkbox changes
checkboxes.forEach((checkbox, index) => {
    checkbox.addEventListener("change", () => {
        updateProgress();
        saveMilestone(checkbox, index);
    });
});

// Reset roadmap
resetButton.addEventListener("click", async () => {
    if (!currentUser) return;

    const confirmed = confirm(
        "Are you sure you want to reset your roadmap progress?"
    );

    if (!confirmed) return;

    resetButton.disabled = true;

    const { error } = await supabase
        .from("roadmap_progress")
        .delete()
        .eq("user_id", currentUser.id)
        .eq("roadmap_slug", roadmapSlug);

    if (error) {
        progressMessage.textContent =
            "Could not reset progress: " + error.message;
        resetButton.disabled = false;
        return;
    }

    checkboxes.forEach(box => {
        box.checked = false;
    });

    updateProgress();
    progressMessage.textContent = "Your roadmap has been reset.";

    resetButton.disabled = false;
});

if (checkboxes.length !== milestoneKeys.length) {
    progressMessage.textContent =
        "Roadmap setup error: expected six milestones.";
} else {
    loadProgress();
}
