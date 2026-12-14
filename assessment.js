
import { supabase } from "./supabase-config.js";

// ========================================
// PATHFINDER - CAREER DISCOVERY ASSESSMENT
// WITH SUPABASE SAVING
// ========================================


// 1. QUESTIONS

const questions = [

    {
        question: "What kind of problem would you enjoy solving?",
        options: [
            {
                text: "Building software and solving logical problems",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "Creating intelligent systems that learn and adapt",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "Designing electronic devices and connected systems",
                domains: ["ece", "electrical"]
            },
            {
                text: "Designing physical structures, machines or vehicles",
                domains: ["mechanical", "civil", "aerospace"]
            }
        ]
    },

    {
        question: "Which kind of project sounds most exciting?",
        options: [
            {
                text: "A website, application or digital platform",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "An AI tool that recognises images or understands language",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "A robot, circuit or smart electronic device",
                domains: ["ece", "mechanical"]
            },
            {
                text: "A sustainable building, aircraft or energy system",
                domains: ["civil", "aerospace", "electrical"]
            }
        ]
    },

    {
        question: "Which subject area attracts your curiosity?",
        options: [
            {
                text: "Programming, algorithms and computing",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "Mathematics, statistics and intelligent systems",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "Electronics, circuits and electricity",
                domains: ["ece", "electrical"]
            },
            {
                text: "Physics, mechanics and the physical world",
                domains: ["mechanical", "civil", "aerospace"]
            }
        ]
    },

    {
        question: "What would you prefer to work with?",
        options: [
            {
                text: "Code, software and digital information",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "Data, algorithms and intelligent models",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "Sensors, circuits and electronic components",
                domains: ["ece", "electrical"]
            },
            {
                text: "Machines, materials and physical designs",
                domains: ["mechanical", "civil", "aerospace"]
            }
        ]
    },

    {
        question: "Which real-world challenge would you like to contribute to?",
        options: [
            {
                text: "Making digital services more useful and accessible",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "Using AI to solve complex problems",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "Developing smarter devices and energy solutions",
                domains: ["ece", "electrical"]
            },
            {
                text: "Improving transportation, infrastructure and machines",
                domains: ["civil", "mechanical", "aerospace"]
            }
        ]
    },

    {
        question: "What would you most like to explore next?",
        options: [
            {
                text: "Build an application and understand how software works",
                domains: ["computer-science", "information-science"]
            },
            {
                text: "Experiment with AI, machine learning and research",
                domains: ["ai-ml", "emerging-tech"]
            },
            {
                text: "Experiment with electronics, robotics and hardware",
                domains: ["ece", "electrical", "mechanical"]
            },
            {
                text: "Explore aircraft, structures and sustainable engineering",
                domains: ["aerospace", "civil", "mechanical"]
            }
        ]
    }

];


// 2. ENGINEERING DOMAIN INFORMATION

const domainData = {

    "computer-science": {
        name: "Computer Science Engineering",
        description: "Explore programming, software systems and computing.",
        skills: ["Programming", "Data Structures", "Algorithms", "Git & GitHub"],
        projects: ["Student management system", "Personal portfolio website"],
        link: "domain.html?domain=computer-science"
    },

    "information-science": {
        name: "Information Science Engineering",
        description: "Explore information systems, data and software solutions.",
        skills: ["SQL", "Programming", "Databases", "Data Analysis"],
        projects: ["College information portal", "Library management system"],
        link: "domain.html?domain=information-science"
    },

    "ai-ml": {
        name: "Artificial Intelligence & Machine Learning",
        description: "Explore intelligent systems, data and machine learning.",
        skills: ["Python", "Mathematics", "Statistics", "Machine Learning"],
        projects: ["Image classification", "Recommendation system"],
        link: "domain.html?domain=ai-ml"
    },

    "ece": {
        name: "Electronics & Communication Engineering",
        description: "Explore circuits, embedded systems and communication.",
        skills: ["Digital Electronics", "C Programming", "Circuits", "Microcontrollers"],
        projects: ["Temperature monitoring system", "Sensor-based project"],
        link: "domain.html?domain=ece"
    },

    "electrical": {
        name: "Electrical Engineering",
        description: "Explore electrical systems, energy and power technologies.",
        skills: ["Circuit Analysis", "Electrical Machines", "Power Electronics", "Control Systems"],
        projects: ["Energy monitoring dashboard", "Solar energy study"],
        link: "domain.html?domain=electrical"
    },

    "mechanical": {
        name: "Mechanical Engineering",
        description: "Explore machines, robotics, manufacturing and design.",
        skills: ["Engineering Mechanics", "CAD", "Thermodynamics", "Materials"],
        projects: ["CAD product design", "Mechanical assembly model"],
        link: "domain.html?domain=mechanical"
    },

    "civil": {
        name: "Civil Engineering",
        description: "Explore infrastructure, structures and sustainable cities.",
        skills: ["Structural Analysis", "Surveying", "Engineering Drawing", "AutoCAD"],
        projects: ["Sustainable building concept", "Rainwater harvesting plan"],
        link: "domain.html?domain=civil"
    },

    "aerospace": {
        name: "Aerospace Engineering",
        description: "Explore aircraft, spacecraft and flight systems.",
        skills: ["Physics", "Mathematics", "Aerodynamics", "CAD"],
        projects: ["Aircraft design concept", "Satellite systems model"],
        link: "domain.html?domain=aerospace"
    },

    "emerging-tech": {
        name: "Emerging Technologies",
        description: "Explore developing technologies across engineering fields.",
        skills: ["Programming", "Research", "Mathematics", "Critical Thinking"],
        projects: ["Smart environmental monitor", "Renewable energy dashboard"],
        link: "domain.html?domain=emerging-tech"
    }

};


// 3. VARIABLES

let currentQuestion = 0;
let selectedOption = null;
let answers = [];
let scores = {};
let currentUser = null;


// 4. HTML ELEMENTS

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const nextButton = document.getElementById("nextQuestion");

const progressBar = document.getElementById("quizProgress");
const questionCount = document.getElementById("questionCount");
const quizPercentage = document.getElementById("quizPercentage");

const quizMessage = document.getElementById("quizMessage");

const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultSaveStatus = document.getElementById("resultSaveStatus");
const recommendationsElement = document.getElementById("recommendations");

const loginLink = document.getElementById("assessmentLoginLink");
const retakeButton = document.getElementById("retakeAssessment");


// 5. RESET SCORES

function resetScores() {

    scores = {};

    Object.keys(domainData).forEach(key => {
        scores[key] = 0;
    });

}


// 6. CALCULATE SCORES FROM ANSWERS

function calculateScores(answerList) {

    const calculatedScores = {};

    Object.keys(domainData).forEach(key => {
        calculatedScores[key] = 0;
    });

    answerList.forEach((answerIndex, questionIndex) => {

        const selected = questions[questionIndex]?.options[answerIndex];

        if (!selected) return;

        selected.domains.forEach(domain => {
            calculatedScores[domain] += 1;
        });

    });

    return calculatedScores;

}


// 7. DISPLAY QUESTION

function showQuestion() {

    selectedOption = null;

    nextButton.disabled = true;

    quizMessage.textContent = "";

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const percentage = Math.round(
        ((currentQuestion + 1) / questions.length) * 100
    );

    quizPercentage.textContent = `${percentage}%`;

    progressBar.style.width = `${percentage}%`;

    optionsElement.replaceChildren();

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "assessment-option";

        button.textContent = option.text;

        button.addEventListener("click", () => {

            selectedOption = index;

            document.querySelectorAll(".assessment-option").forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            nextButton.disabled = false;

        });

        optionsElement.appendChild(button);

    });

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See my results →"
            : "Next question →";

}


// 8. CALCULATE RESULTS

function calculateResults() {

    return Object.entries(scores)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

}


// 9. CREATE RESULT CARDS

function createResultCard(key, score, index) {

    const domain = domainData[key];

    if (!domain) return document.createElement("div");

    const card = document.createElement("article");

    card.className = "recommendation-card";

    const rank = document.createElement("p");

    rank.className = "eyebrow";
    rank.textContent = `MATCH ${index + 1}`;

    const heading = document.createElement("h3");

    heading.textContent = domain.name;

    const description = document.createElement("p");

    description.textContent = domain.description;

    const skillsHeading = document.createElement("h4");

    skillsHeading.textContent = "Skills to explore";

    const skills = document.createElement("p");

    skills.textContent = domain.skills.join(" • ");

    const projectsHeading = document.createElement("h4");

    projectsHeading.textContent = "Beginner project ideas";

    const projects = document.createElement("p");

    projects.textContent = domain.projects.join(" • ");

    const link = document.createElement("a");

    link.href = domain.link;
    link.className = "recommendation-link";

    link.textContent = "Explore this domain →";

    card.append(
        rank,
        heading,
        description,
        skillsHeading,
        skills,
        projectsHeading,
        projects,
        link
    );

    return card;

}


// 10. DISPLAY RESULTS

function showResults(rankedDomains, saved = false) {

    quiz.hidden = true;
    result.hidden = false;

    resultTitle.textContent =
        "Your curiosity has a direction.";

    resultDescription.textContent =
        "Based on your answers, here are three engineering domains worth exploring. These are starting points, not fixed career decisions.";

    recommendationsElement.replaceChildren();

    rankedDomains.forEach(([key, score], index) => {

        recommendationsElement.appendChild(
            createResultCard(key, score, index)
        );

    });

    if (saved) {

        resultSaveStatus.textContent =
            "✓ Your assessment results are saved to your Pathfinder account.";

        loginLink.hidden = true;

    } else if (currentUser) {

        resultSaveStatus.textContent =
            "Your results could not be saved. Please check your connection and try again.";

        loginLink.hidden = true;

    } else {

        resultSaveStatus.textContent =
            "You are viewing these results as a guest. Log in to save them to your account.";

        loginLink.hidden = false;

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 11. SAVE RESULTS TO SUPABASE

async function saveAssessmentResults() {

    if (!currentUser) {
        return false;
    }

    const rankedDomains = calculateResults();

    const recommendations = rankedDomains.map(([key, score]) => ({
        key,
        score
    }));

    const { error } = await supabase
        .from("assessment_results")
        .upsert({

            user_id: currentUser.id,

            answers: answers,

            scores: scores,

            recommendations: recommendations,

            updated_at: new Date().toISOString()

        }, {
            onConflict: "user_id"
        });

    if (error) {

        console.error("Assessment save error:", error);

        return false;

    }

    return true;

}


// 12. LOAD SAVED RESULTS

async function loadSavedAssessment() {

    if (!currentUser) return false;

    const { data, error } = await supabase
        .from("assessment_results")
        .select("*")
        .eq("user_id", currentUser.id)
        .maybeSingle();

    if (error) {

        console.error("Assessment loading error:", error);

        quizMessage.textContent =
            "Could not load your saved assessment. You can still take the test.";

        return false;

    }

    if (!data) return false;

    // Validate the saved answers before using them.

    if (
        !Array.isArray(data.answers) ||
        data.answers.length !== questions.length ||
        !data.answers.every((answer, index) =>
            Number.isInteger(answer) &&
            answer >= 0 &&
            answer < questions[index].options.length
        )
    ) {

        console.warn("Saved assessment answers are invalid.");

        return false;

    }

    answers = data.answers;

    scores = calculateScores(answers);

    const rankedDomains = calculateResults();

    showResults(rankedDomains, true);

    return true;

}


// 13. NEXT QUESTION BUTTON

nextButton.addEventListener("click", async () => {

    if (selectedOption === null) return;

    answers[currentQuestion] = selectedOption;

    scores = calculateScores(answers);

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        nextButton.disabled = true;

        nextButton.textContent = "Saving results...";

        quizMessage.textContent = "Calculating your recommendations...";

        const saved = await saveAssessmentResults();

        showResults(calculateResults(), saved);

        nextButton.textContent = "See my results →";

    }

});


// 14. RETAKE ASSESSMENT

retakeButton.addEventListener("click", () => {

    currentQuestion = 0;

    selectedOption = null;

    answers = [];

    resetScores();

    result.hidden = true;

    quiz.hidden = false;

    quizMessage.textContent = "";

    progressBar.style.width = "17%";

    showQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 15. INITIALISE ASSESSMENT

async function initializeAssessment() {

    resetScores();

    nextButton.disabled = true;

    quizMessage.textContent = "Checking your saved assessment...";

    try {

        const { data, error } = await supabase.auth.getUser();

        if (error) {
            throw error;
        }

        currentUser = data.user;

        // If a saved result exists, display it.

        const hasSavedAssessment = await loadSavedAssessment();

        if (hasSavedAssessment) {
            return;
        }

        // Otherwise start a fresh assessment.

        quiz.hidden = false;

        result.hidden = true;

        currentQuestion = 0;

        answers = [];

        resetScores();

        showQuestion();

        if (!currentUser) {

            quizMessage.textContent =
                "You can take the assessment as a guest, but you must log in to save your results.";

        }

    } catch (error) {

        console.error("Assessment initialization error:", error);

        quiz.hidden = false;

        result.hidden = true;

        currentUser = null;

        currentQuestion = 0;

        answers = [];

        resetScores();

        showQuestion();

        quizMessage.textContent =
            "Unable to check saved results. You can still take the assessment, but saving requires a working login.";

    }

}


// START

initializeAssessment();
