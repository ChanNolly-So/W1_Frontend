// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#score");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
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
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  element.style.display="none";
  
}

function show(element) {
  // TODO
  element.style.display="block";
}

function onStart() {
  // Render the current question
  hide(dom_start);
  show(dom_quiz);
  // Display the quiz view,
  renderQuestion();
}

function renderQuestion() {
  let q = questions[runningQuestionIndex];
  dom_question.innerText = q.title;
  dom_choiceA.innerText = q.choiceA;
  dom_choiceB.innerText = q.choiceB;
  dom_choiceC.innerText = q.choiceC;
  dom_choiceD.innerText = q.choiceD;
}
function checkAnswer(answer) {
  // Update the score, display the next question or the score view
  let q = questions[runningQuestionIndex];
  if (answer==q.correct) {
    score++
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
function renderScore() {
  // Calculate the amount of question percent answered by the user
  // Choose the emoji based on the scorePercent
  let scorePercent = Math.round((score / questions.length) * 100);
  
  // Determine emoji based on score percentage
  let imagePath = "";
  if (scorePercent < 20) {
    imagePath = "20.png";
  } else if (scorePercent < 40) {
    imagePath = "40.png";
  } else if (scorePercent < 60) {
    imagePath = "60.png";
  } else if (scorePercent < 80) {
    imagePath = "80.png";
  } else {
    imagePath = "100.png";
  }
  
  dom_score.innerHTML = `
    <h2>Your Score: ${score} / ${questions.length}</h2>
    <p>${scorePercent}% <img src="${imagePath}" alt="Score Emoji" style="width: 50px; height: auto;"></p>
    <p>${scorePercent >= 60 ? "Great job!" : "Keep practicing!"}</p>
  `;
}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
