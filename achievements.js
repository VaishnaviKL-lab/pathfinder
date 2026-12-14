
import { supabase } from "./supabase-config.js";

const totalAchievementsElement =
    document.getElementById("totalAchievements");

const completedChallengesElement =
    document.getElementById("completedChallenges");

const completedSkillsElement =
    document.getElementById("completedSkills");

const completedProjectsElement =
    document.getElementById("completedProjects");

const overallPercentageElement =
    document.getElementById("overallPercentage");

const overallProgressBar =
    document.getElementById("overallProgressBar");

const overallProgressMessage =
    document.getElementById("overallProgressMessage");

const achievementCountElement =
    document.getElementById("achievementCount");

const achievementGrid =
    document.getElementById("achievementGrid");


function readLocalData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error(`Could not read ${key}:`, error);
        return fallback;
    }
}


function getCodingProgress() {
    const completed = readLocalData(
        "pathfinderPythonCompleted",
        []
    );

    return Array.isArray(completed) ? completed : [];
}


function getSkillProgress() {
    const skills = readLocalData(
        "pathfinderSkillStatuses",
        {}
    );

    if (!skills || typeof skills !== "object" || Array.isArray(skills)) {
        return [];
    }

    return Object.values(skills).filter(
        status => String(status).toLowerCase() === "completed"
    );
}


function getProjectProgress() {
    const projects = readLocalData(
        "pathfinderStudentPortfolio",
        []
    );

    if (!Array.isArray(projects)) {
        return [];
    }

    return projects.filter(
        project =>
            String(project.status).toLowerCase() === "completed"
    );
}


async function getRoadmapProgress() {
    const {
        data: { user },
        error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
        return 0;
    }

    const { data, error } = await supabase
        .from("roadmap_progress")
        .select("milestone_key")
        .eq("user_id", user.id)
        .eq("roadmap_slug", "machine-learning-engineer")
        .eq("completed", true);

    if (error) {
        console.error("Roadmap progress could not be loaded:", error);
        return 0;
    }

    return data ? data.length : 0;
}


function createAchievement(
    title,
    description,
    icon,
    unlocked
) {
    return {
        title,
        description,
        icon,
        unlocked
    };
}


function renderAchievements(achievements) {
    achievementGrid.innerHTML = "";

    achievements.forEach(achievement => {
        const card = document.createElement("article");

        card.className = achievement.unlocked
            ? "achievement-card unlocked"
            : "achievement-card locked";

        const icon = document.createElement("div");
        icon.className = "achievement-icon";
        icon.textContent = achievement.icon;

        const content = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = achievement.title;

        const description = document.createElement("p");
        description.textContent = achievement.description;

        const status = document.createElement("span");
        status.className = "achievement-status";
        status.textContent = achievement.unlocked
            ? "UNLOCKED"
            : "NOT YET UNLOCKED";

        content.append(title, description, status);
        card.append(icon, content);

        achievementGrid.appendChild(card);
    });
}


async function loadAchievements() {
    try {
        const coding = getCodingProgress();
        const skills = getSkillProgress();
        const projects = getProjectProgress();
        const roadmap = await getRoadmapProgress();

        const codingCount = coding.length;
        const skillCount = skills.length;
        const projectCount = projects.length;

        completedChallengesElement.textContent =
            `${codingCount} / 3`;

        completedSkillsElement.textContent = skillCount;
        completedProjectsElement.textContent = projectCount;

        const achievements = [
            createAchievement(
                "First Steps",
                "Complete your first Python coding challenge.",
                "🌱",
                codingCount >= 1
            ),

            createAchievement(
                "Problem Solver",
                "Complete all three beginner Python challenges.",
                "🧩",
                codingCount >= 3
            ),

            createAchievement(
                "Skill Builder",
                "Mark your first skill as completed.",
                "⚡",
                skillCount >= 1
            ),

            createAchievement(
                "Skill Explorer",
                "Complete five skills in the Skills Hub.",
                "🎯",
                skillCount >= 5
            ),

            createAchievement(
                "First Creation",
                "Add your first project to your portfolio.",
                "🛠️",
                projects.length >= 1
            ),

            createAchievement(
                "Project Finisher",
                "Complete your first portfolio project.",
                "🏆",
                projectCount >= 1
            ),

            createAchievement(
                "Roadmap Starter",
                "Complete your first roadmap milestone.",
                "🗺️",
                roadmap >= 1
            ),

            createAchievement(
                "Roadmap Achiever",
                "Complete all six roadmap milestones.",
                "🚀",
                roadmap >= 6
            )
        ];

        const unlockedCount = achievements.filter(
            achievement => achievement.unlocked
        ).length;

        const percentage = Math.round(
            (unlockedCount / achievements.length) * 100
        );

        totalAchievementsElement.textContent = unlockedCount;
        achievementCountElement.textContent =
            `${unlockedCount} / ${achievements.length} unlocked`;

        overallPercentageElement.textContent = `${percentage}%`;
        overallProgressBar.style.width = `${percentage}%`;

        overallProgressMessage.textContent =
            unlockedCount === achievements.length
                ? "You've unlocked every achievement. Keep building!"
                : `${achievements.length - unlockedCount} achievements left to unlock.`;

        renderAchievements(achievements);

    } catch (error) {
        console.error("Achievement loading error:", error);

        achievementGrid.textContent =
            "We couldn't load your achievements. Please refresh the page.";
    }
}


loadAchievements();
