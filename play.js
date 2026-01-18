// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz     = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA  = document.querySelector("#A");
const dom_choiceB  = document.querySelector("#B");
const dom_choiceC  = document.querySelector("#C");
const dom_choiceD  = document.querySelector("#D");
const dom_score    = document.querySelector("#score");
const dom_start    = document.querySelector("#start");

// DATA -----------------------------------------------------------------
const STORAGE_KEY = "quizQuestions";

let questions = [];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
    if (element) element.style.display = "none";
}

function show(element) {
    if (element) element.style.display = "block";
}
// Load questions from localStorage (this is the key part)

function loadQuestions() {
    const saved = localStorage.getItem(STORAGE_KEY);

 if (saved) {
  try {
    questions = JSON.parse(saved);
     console.log(`Successfully loaded ${questions.length} questions from storage`);
    } catch (e) {
     console.error("Saved quiz data is corrupted:", e);
      questions = [];
        }
    }
 if (questions.length === 0) {
 questions = [
  {
     title: "What does HTML stand for?",
     choiceA: "Hi Thierry More Laught",
     choiceB: "How To move Left",
     choiceC: "Ho Theary Missed the Laundry !",
     choiceD: "Hypertext Markup Language",
     correct: "D",
 },
  {
   title: "What does CSS stand for?",
   choiceA: "Cisco and Super Start",
   choiceB: "Ci So Sa",
   choiceC: "Cascading Style Sheets ",
   choiceD: "I don't know !",
    correct: "C",
   },
  {
   title: "What does JS stand for?",
   choiceA: "Junior stars",
   choiceB: "Justing Star",
   choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
    }
  ];
   console.log("No saved data found → using default 3 questions");
    }
}

// Start quiz
function onStart() {
    hide(dom_start);
    show(dom_quiz);
    runningQuestionIndex = 0;
    score = 0;
    renderQuestion();
}

// Render question
function renderQuestion() {
    const q = questions[runningQuestionIndex];

    dom_question.textContent = q.title;
    dom_choiceA.textContent  = q.choiceA;
    dom_choiceB.textContent  = q.choiceB;
    dom_choiceC.textContent  = q.choiceC;
    dom_choiceD.textContent  = q.choiceD;
}

// Check answer
function checkAnswer(answer) {
    const q = questions[runningQuestionIndex];

    if (answer === q.correct) {
        score++;
    }

    runningQuestionIndex++;

    if (runningQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        hide(dom_quiz);
        show(dom_score);
        renderScore();
    }
}

// Show score
function renderScore() {
  // Calculate the amount of question percent answered by the user
  // Choose the emoji based on the scorePercent
  // Determine emoji based on score percentage

    const total = questions.length;
    const scorePercent = Math.round((score / total) * 100);

    let imagePath = "100.png";
    if (scorePercent < 20) imagePath = "20.png";
    else if (scorePercent < 40) imagePath = "40.png";
    else if (scorePercent < 60) imagePath = "60.png";
    else if (scorePercent < 80) imagePath = "80.png";

    dom_score.innerHTML = `
        <h2>Your Score: ${score} / ${total}</h2>
        <p>${scorePercent}% <img src="${imagePath}" alt="Score" style="width: 50px; height: auto;"></p>
        <p>${scorePercent >= 60 ? "Great job!" : "Keep practicing!"}</p>
    `;
}


// Event Listeners
if (dom_start) {
    dom_start.addEventListener("click", onStart);
}

dom_choiceA.onclick = () => checkAnswer("A");
dom_choiceB.onclick = () => checkAnswer("B");
dom_choiceC.onclick = () => checkAnswer("C");
dom_choiceD.onclick = () => checkAnswer("D");

// Start app
loadQuestions(); 
show(dom_start);
hide(dom_quiz);
 hide(dom_score);