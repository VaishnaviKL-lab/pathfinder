
const challenges = [
    {
        id: 1,
        title: "Add Two Numbers",
        description:
            "Write a Python program that reads two integers and prints their sum.",

        exampleInput: "3\n5",
        exampleOutput: "8",

        starterCode:
`a = int(input())
b = int(input())

# Write your code below
`,

        hint:
            "Use the + operator to add the two numbers. Print the result.",

        tests: [
            { input: "3\n5\n", expected: "8" },
            { input: "10\n20\n", expected: "30" },
            { input: "-4\n9\n", expected: "5" }
        ]
    },

    {
        id: 2,
        title: "Even or Odd",
        description:
            "Read an integer and print 'Even' if it is divisible by 2, otherwise print 'Odd'.",

        exampleInput: "7",
        exampleOutput: "Odd",

        starterCode:
`n = int(input())

# Write your code below
`,

        hint:
            "Use the modulus operator (%). If n % 2 equals 0, the number is even.",

        tests: [
            { input: "7\n", expected: "Odd" },
            { input: "12\n", expected: "Even" },
            { input: "0\n", expected: "Even" }
        ]
    },

    {
        id: 3,
        title: "Largest of Three",
        description:
            "Read three integers and print the largest number among them.",

        exampleInput: "4\n9\n2",
        exampleOutput: "9",

        starterCode:
`a = int(input())
b = int(input())
c = int(input())

# Write your code below
`,

        hint:
            "You can use if, elif and else, or Python's max() function.",

        tests: [
            { input: "4\n9\n2\n", expected: "9" },
            { input: "15\n6\n10\n", expected: "15" },
            { input: "3\n3\n2\n", expected: "3" }
        ]
    }
];

let currentChallenge = challenges[0];
let pyodideInstance = null;
let isRunning = false;

const editor = document.getElementById("codeEditor");
const runButton = document.getElementById("runCode");
const resetButton = document.getElementById("resetCode");

const outputBox = document.getElementById("outputBox");
const outputStatus = document.getElementById("outputStatus");

const completedCount = document.getElementById("completedCount");
const overallProgress = document.getElementById("overallProgress");
const overallMessage = document.getElementById("overallMessage");

const hintButton = document.getElementById("hintButton");
const hintText = document.getElementById("hintText");


// Load saved completion progress
function getCompletedChallenges() {
    try {
        return JSON.parse(
            localStorage.getItem("pathfinderPythonCompleted") || "[]"
        );
    } catch {
        return [];
    }
}


// Update progress display
function updateProgress() {
    const completed = getCompletedChallenges();

    completedCount.textContent = `${completed.length} / ${challenges.length}`;

    const percentage = (completed.length / challenges.length) * 100;

    overallProgress.style.width = `${percentage}%`;

    overallMessage.textContent =
        completed.length === challenges.length
            ? "All beginner challenges completed. Excellent work!"
            : `${challenges.length - completed.length} challenges left to complete.`;

    challenges.forEach(challenge => {
        const status = document.getElementById(`status-${challenge.id}`);

        if (status) {
            status.textContent = completed.includes(challenge.id) ? "✓" : "○";
        }
    });
}


// Save completed challenge
function markCompleted(id) {
    const completed = getCompletedChallenges();

    if (!completed.includes(id)) {
        completed.push(id);

        localStorage.setItem(
            "pathfinderPythonCompleted",
            JSON.stringify(completed)
        );
    }

    updateProgress();
}


// Load a challenge
function loadChallenge(id) {
    currentChallenge = challenges.find(
        challenge => challenge.id === Number(id)
    );

    if (!currentChallenge) return;

    document.getElementById("challengeNumber").textContent =
        `CHALLENGE ${String(currentChallenge.id).padStart(2, "0")}`;

    document.getElementById("challengeTitle").textContent =
        currentChallenge.title;

    document.getElementById("challengeDescription").textContent =
        currentChallenge.description;

    document.getElementById("exampleInput").textContent =
        currentChallenge.exampleInput;

    document.getElementById("exampleOutput").textContent =
        currentChallenge.exampleOutput;

    const savedDraft = localStorage.getItem(
        `pathfinderPythonDraft${id}`
    );

    editor.value = savedDraft || currentChallenge.starterCode;

    outputBox.textContent = "Your test results will appear here.";
    outputStatus.textContent = "Not run yet";

    hintText.hidden = true;
    hintText.textContent = currentChallenge.hint;

    document.querySelectorAll(".challenge-option").forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.id) === Number(id)
        );
    });
}


// Save code drafts
editor.addEventListener("input", () => {
    localStorage.setItem(
        `pathfinderPythonDraft${currentChallenge.id}`,
        editor.value
    );
});


// Load Python runtime
async function loadPython() {
    if (pyodideInstance) return pyodideInstance;

    outputStatus.textContent = "Loading Python...";

    if (typeof loadPyodide !== "function") {
        throw new Error("Python runtime could not be loaded. Check your internet connection.");
    }

    pyodideInstance = await loadPyodide();

    return pyodideInstance;
}


// Run code against one test case
async function runTest(code, test) {
    const safeCode = JSON.stringify(code);
    const safeInput = JSON.stringify(test.input);

    const pythonScript = `
import sys
import io

original_stdin = sys.stdin
original_stdout = sys.stdout

sys.stdin = io.StringIO(${safeInput})
sys.stdout = io.StringIO()

try:
    exec(${safeCode})
    result = sys.stdout.getvalue().strip()
finally:
    sys.stdin = original_stdin
    sys.stdout = original_stdout

result
`;

    const result = await pyodideInstance.runPythonAsync(pythonScript);

    return String(result);
}


// Run all test cases
async function executeChallenge() {
    if (isRunning) return;

    const code = editor.value.trim();

    if (!code) {
        outputBox.textContent = "Write some Python code first.";
        return;
    }

    isRunning = true;
    runButton.disabled = true;
    runButton.textContent = "Running...";

    outputStatus.textContent = "Checking...";
    outputBox.textContent = "";

    try {
        await loadPython();

        let passed = 0;
        let results = [];

        for (let i = 0; i < currentChallenge.tests.length; i++) {
            const test = currentChallenge.tests[i];

            try {
                const actual = await runTest(code, test);
                const expected = test.expected;

                if (actual === expected) {
                    passed++;

                    results.push(
                        `✓ Test ${i + 1}: Passed`
                    );
                } else {
                    results.push(
                        `✗ Test ${i + 1}: Failed\nExpected: ${expected}\nReceived: ${actual || "(no output)"}`
                    );
                }

            } catch (error) {
                results.push(
                    `✗ Test ${i + 1}: Error\n${error.message}`
                );

                break;
            }
        }

        outputBox.textContent = results.join("\n\n");

        if (passed === currentChallenge.tests.length) {
            outputStatus.textContent = "All tests passed!";
            outputStatus.className = "success-status";

            markCompleted(currentChallenge.id);

        } else {
            outputStatus.textContent =
                `${passed} / ${currentChallenge.tests.length} passed`;

            outputStatus.className = "failed-status";
        }

    } catch (error) {
        console.error(error);

        outputStatus.textContent = "Could not run code";
        outputBox.textContent = error.message;
    }

    isRunning = false;
    runButton.disabled = false;
    runButton.textContent = "▶ Run & Test";
}


// Challenge selection
document.querySelectorAll(".challenge-option").forEach(button => {
    button.addEventListener("click", () => {
        loadChallenge(button.dataset.id);
    });
});


// Run button
runButton.addEventListener("click", executeChallenge);


// Reset code
resetButton.addEventListener("click", () => {
    editor.value = currentChallenge.starterCode;

    localStorage.removeItem(
        `pathfinderPythonDraft${currentChallenge.id}`
    );

    outputBox.textContent = "Code reset.";
    outputStatus.textContent = "Not run yet";
});


// Hint button
hintButton.addEventListener("click", () => {
    hintText.hidden = !hintText.hidden;

    hintButton.textContent = hintText.hidden
        ? "💡 Show hint"
        : "Hide hint";
});


// Initial setup
loadChallenge(1);
updateProgress();
