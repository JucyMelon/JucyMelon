// script.js - Handles quiz logic and UI

const quizData = [
    { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: "Paris" },
    { question: "Which language runs in a web browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
    { question: "What does CSS stand for?", options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"], answer: "Cascading Style Sheets" }
];

let currentQuestionIndex = 0;
let userAnswers = new Array(quizData.length).fill(null);
let timeSpent = new Array(quizData.length).fill(0); 

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const timeDisplay = document.getElementById("time");

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        
        if (userAnswers[currentQuestionIndex] === option) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => selectAnswer(option));
        optionsContainer.appendChild(button);
    });

    prevBtn.classList.toggle("hidden", currentQuestionIndex === 0);
    
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.classList.add("hidden");
        submitBtn.classList.remove("hidden");
    } else {
        nextBtn.classList.remove("hidden");
        submitBtn.classList.add("hidden");
    }

    // Call the function from timer.js!
    startTimer(timeSpent, currentQuestionIndex, timeDisplay);
}

function selectAnswer(selectedOption) {
    userAnswers[currentQuestionIndex] = selectedOption;
    
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(btn => {
        btn.classList.remove("selected");
        if (btn.innerText === selectedOption) {
            btn.classList.add("selected");
        }
    });
}

function showResults() {
    // Call the function from timer.js!
    stopTimer(); 
    
    let score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizData[index].answer) score++;
    });

    let timeStatsHTML = timeSpent.map((time, index) => {
        return `<li>Question ${index + 1}: ${time} seconds</li>`;
    }).join('');

    resultScreen.innerHTML = `
        <h2>Quiz Completed!</h2>
        <p>Your score is: <strong>${score} / ${quizData.length}</strong></p>
        <h3>Time Spent:</h3>
        <ul>${timeStatsHTML}</ul>
        <button id="restart-btn" style="margin-top: 20px;">Restart Quiz</button>
    `;

    document.getElementById("restart-btn").addEventListener("click", restartQuiz);
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
}

function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers.fill(null);
    timeSpent.fill(0);
    quizScreen.classList.remove("hidden");
    resultScreen.classList.add("hidden");
    loadQuestion();
}
let questions = [];
let currentIdx = 0;
let score = 0;
let timer;
let timeLeft = 15;

const homeScreen = document.getElementById('home-screen');
const loadingScreen = document.getElementById('loading');
const quizContent = document.getElementById('quiz-content');
const resultScreen = document.getElementById('result-screen');
const optionsContainer = document.getElementById('options-container');

// START BUTTON CLICK
document.getElementById('start-btn').addEventListener('click', async () => {
    const category = document.getElementById('category-select').value;
    const difficulty = document.getElementById('difficulty-select').value;
    const amount = document.getElementById('amount-select').value;

    homeScreen.classList.add('hidden');
    loadingScreen.classList.remove('hidden');

    let url = `https://opentdb.com/api.php?amount=${amount}&type=multiple`;
    if (category !== 'any') url += `&category=${category}`;
    if (difficulty !== 'any') url += `&difficulty=${difficulty}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        questions = data.results;
        
        if(questions.length === 0) throw new Error("No questions found");
        
        loadingScreen.classList.add('hidden');
        quizContent.classList.remove('hidden');
        showQuestion();
    } catch (err) {
        alert("Error: " + err.message);
        location.reload();
    }
});

function showQuestion() {
    clearInterval(timer);
    optionsContainer.innerHTML = '';
    
    const q = questions[currentIdx];
    document.getElementById('category-tag').innerText = q.category;
    document.getElementById('question').innerHTML = q.question;
    document.getElementById('progress').innerText = `${currentIdx + 1}/${questions.length}`;

    // Shuffle answers
    const answers = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);

    answers.forEach(ans => {
        const btn = document.createElement('div');
        btn.innerHTML = ans;
        btn.classList.add('option-btn');
        btn.onclick = () => handleAnswer(ans, q.correct_answer, btn);
        optionsContainer.appendChild(btn);
    });

    startTimer();
}

function handleAnswer(selected, correct, btn) {
    clearInterval(timer);
    const allBtns = optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none');

    if (selected === correct) {
        score++;
        btn.classList.add('correct');
        document.getElementById('score').innerText = score;
    } else {
        if(btn) btn.classList.add('wrong');
        // Find correct one and highlight it
        Array.from(allBtns).find(b => b.innerHTML === correct).classList.add('correct');
    }

    setTimeout(() => {
        currentIdx++;
        if (currentIdx < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function startTimer() {
    timeLeft = 15;
    document.getElementById('timer').innerText = `${timeLeft}s`;
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = `${timeLeft}s`;
        if(timeLeft <= 0) {
            handleAnswer("", questions[currentIdx].correct_answer, null);
        }
    }, 1000);
}

function showResults() {
    quizContent.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
}
prevBtn.addEventListener("click", () => {
    currentQuestionIndex--;
    loadQuestion();
});

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    loadQuestion();
});

submitBtn.addEventListener("click", showResults);

// Initialize App
loadQuestion();