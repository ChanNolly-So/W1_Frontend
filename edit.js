// edit.js - Fixed: defaults always show first, full editing, auto-save

const STORAGE_KEY = "quizQuestions";

let questions = [];

// DOM Elements
const questionsList = document.getElementById("questions-list");
const addBtn = document.getElementById("add-question-btn");

// Safe escape HTML
function escapeHtml(unsafe) {
    if (unsafe == null || unsafe === undefined) return "";
    return String(unsafe)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Default questions (always load first if nothing valid saved)
const DEFAULT_QUESTIONS = [
    {
        title: "What does HTML stand for?",
        choiceA: "Hi Thierry More Laught",
        choiceB: "How To move Left",
        choiceC: "Ho Theary Missed the Laundry !",
        choiceD: "Hypertext Markup Language",
        correct: "D"
    },
    {
        title: "What does CSS stand for?",
        choiceA: "Cisco and Super Start",
        choiceB: "Ci So Sa",
        choiceC: "Cascading Style Sheets ",
        choiceD: "I don't know !",
        correct: "C"
    },
    {
        title: "What does JS stand for?",
        choiceA: "Junior stars",
        choiceB: "Justing Star",
        choiceC: "Javascript",
        choiceD: "RonanScript",
        correct: "C"
    }
];

// Load questions - defaults if no valid saved data
function loadQuestions() {
    let loaded = false;
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                // Check if every question has required fields
                if (parsed.every(q => q.title && q.correct && q.choiceA && q.choiceB && q.choiceC && q.choiceD)) {
                    questions = parsed;
                    loaded = true;
                    console.log(`Loaded ${questions.length} saved questions`);
                }
            }
        } catch (e) {
            console.warn("Saved data corrupted, using defaults", e);
        }
    }

    if (!loaded) {
        questions = DEFAULT_QUESTIONS.map(q => ({ ...q })); // copy defaults
        console.log("No valid saved data → showing default questions");
    }

    renderQuestions();
}

function renderQuestions() {
    questionsList.innerHTML = "";

    questions.forEach((q, index) => {
        const card = document.createElement("div");
        card.className = "question-card";

        card.innerHTML = `
            <div class="question-header">
                <input type="text" class="question-title" 
                       value="${escapeHtml(q.title ?? '')}" 
                       data-index="${index}"
                       placeholder="Enter question...">

                <div class="actions">
                    <button class="edit-btn" title="Edit answers" onclick="toggleEdit(${index})">
                        <img src="edit.svg" alt="Edit" class="icon-img">
                    </button>
                    <button class="delete-btn" title="Delete question" onclick="deleteQuestion(${index})">
                        <img src="trash.png" alt="Delete" class="icon-img">
                    </button>
                </div>
            </div>

            <div class="edit-panel hidden" id="edit-panel-${index}">
                <div class="answer-field">
                    <label>A</label>
                    <input type="text" value="${escapeHtml(q.choiceA ?? '')}" 
                           data-field="choiceA" data-index="${index}">
                </div>
                <div class="answer-field">
                    <label>B</label>
                    <input type="text" value="${escapeHtml(q.choiceB ?? '')}" 
                           data-field="choiceB" data-index="${index}">
                </div>
                <div class="answer-field">
                    <label>C</label>
                    <input type="text" value="${escapeHtml(q.choiceC ?? '')}" 
                           data-field="choiceC" data-index="${index}">
                </div>
                <div class="answer-field">
                    <label>D</label>
                    <input type="text" value="${escapeHtml(q.choiceD ?? '')}" 
                           data-field="choiceD" data-index="${index}">
                </div>
                <div class="answer-field">
                    <label>Correct</label>
                    <select data-field="correct" data-index="${index}">
                        <option value="A" ${q.correct === "A" ? "selected" : ""}>A</option>
                        <option value="B" ${q.correct === "B" ? "selected" : ""}>B</option>
                        <option value="C" ${q.correct === "C" ? "selected" : ""}>C</option>
                        <option value="D" ${q.correct === "D" ? "selected" : ""}>D</option>
                    </select>
                </div>
            </div>
        `;

        // Auto-save
        card.querySelectorAll("input, select").forEach(input => {
            input.addEventListener("input", function() {
                const idx = Number(this.dataset.index);
                const field = this.dataset.field;
                const value = this.value;

                if (field) {
                    questions[idx][field] = value;
                } else {
                    questions[idx].title = value;
                }

                saveQuestions();
            });
        });

        questionsList.appendChild(card);
    });
}

function toggleEdit(index) {
    document.getElementById(`edit-panel-${index}`).classList.toggle("hidden");
}

function deleteQuestion(index) {
    if (confirm("Delete this question?")) {
        questions.splice(index, 1);
        renderQuestions();
        saveQuestions();
    }
}

function addQuestion() {
    questions.push({
        title: "New question...",
        choiceA: "Option A",
        choiceB: "Option B",
        choiceC: "Option C",
        choiceD: "Option D",
        correct: "A"
    });
    renderQuestions();
    saveQuestions();
}

function saveQuestions() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}

if (addBtn) {
    addBtn.addEventListener("click", addQuestion);
} else {
    console.error("Add button not found!");
}

// Start
loadQuestions();