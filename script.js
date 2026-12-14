
// NAVIGATION HIGHLIGHT

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPage = link.getAttribute("href").split("#")[0];

    if (linkPage === currentPage) {
        link.classList.add("active-link");
    }
});


// ROADMAP PROGRESS

const checkboxes = document.querySelectorAll(".step-check");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");

const resetButton = document.getElementById("resetRoadmap");

const storageKey = "pathfinder-ml-roadmap";

function updateProgress() {

    const completed = document.querySelectorAll(
        ".step-check:checked"
    ).length;

    const total = checkboxes.length;

    const percentage = Math.round((completed / total) * 100);

    progressBar.style.width = percentage + "%";

    progressText.textContent = percentage + "% completed";

    if (percentage === 100) {
        progressMessage.textContent =
            "Amazing! You completed your roadmap.";
    } else if (percentage > 0) {
        progressMessage.textContent =
            "Great progress! Keep moving forward.";
    } else {
        progressMessage.textContent =
            "Your journey starts with the first step.";
    }

    const steps = Array.from(checkboxes).map(box => box.checked);

    localStorage.setItem(storageKey, JSON.stringify(steps));

    checkboxes.forEach(box => {
        box.closest(".roadmap-item").classList.toggle(
            "completed",
            box.checked
        );
    });
}


// RESTORE SAVED PROGRESS

const savedProgress = JSON.parse(
    localStorage.getItem(storageKey) || "null"
);

if (savedProgress) {
    checkboxes.forEach((box, index) => {
        box.checked = Boolean(savedProgress[index]);
    });
}

checkboxes.forEach(box => {
    box.addEventListener("change", updateProgress);
});


// RESET ROADMAP

if (resetButton) {
    resetButton.addEventListener("click", function () {

        checkboxes.forEach(box => {
            box.checked = false;
        });

        updateProgress();

    });
}

updateProgress();

