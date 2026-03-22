// timer.js - Handles all time-tracking logic

let timerInterval;

function startTimer(timeSpentArray, currentQuestionIndex, timeDisplayElement) {
    // Stop any existing timer before starting a new one
    clearInterval(timerInterval); 
    
    // Show the current time immediately when jumping to a question
    timeDisplayElement.innerText = timeSpentArray[currentQuestionIndex];
    
    // Start counting up by 1 every second (1000ms)
    timerInterval = setInterval(() => {
        timeSpentArray[currentQuestionIndex]++;
        timeDisplayElement.innerText = timeSpentArray[currentQuestionIndex];
    }, 1000);
}

function stopTimer() {
    // Stops the clock when the quiz is over
    clearInterval(timerInterval);
}