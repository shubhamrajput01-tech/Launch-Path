let currentQuestion = 0;
let userAnswers = [];
let timerInterval;
let timeRemaining = 1200;
let questions = [];

function displayQuestion(index) {
    if (index < 0 || index >= questions.length) return;
    
    const question = questions[index];
    document.getElementById('questionNumber').textContent = `Question ${index + 1} of ${questions.length}`;
    document.getElementById('questionText').textContent = question.q;
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((opt, i) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option' + (userAnswers[index] === i ? ' selected' : '');
        optionDiv.onclick = () => selectOption(i);
        
        const label = String.fromCharCode(65 + i);
        optionDiv.innerHTML = `
            <span class="option-label">${label}</span>
            <span>${opt}</span>
        `;
        
        optionsContainer.appendChild(optionDiv);
    });
    
    const progress = ((index + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    document.getElementById('prevBtn').style.display = index === 0 ? 'none' : 'inline-block';
    
    if (index === questions.length - 1) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'inline-block';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

function selectOption(optionIndex) {
    userAnswers[currentQuestion] = optionIndex;
    displayQuestion(currentQuestion);
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion(currentQuestion);
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion(currentQuestion);
    }
}

function updateTimer() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
    
    const timerEl = document.getElementById('timer');
    if (timeRemaining <= 60) {
        timerEl.classList.add('danger');
    } else if (timeRemaining <= 300) {
        timerEl.classList.add('warning');
    }
    
    if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitQuiz();
    }
    
    timeRemaining--;
}

function startQuiz() {
    const user = getCurrentUser();
    if (!user) {
        showNotification('Please register first', 'error');
        navigateTo('registration.html');
        return;
    }
    
    currentQuestion = 0;
    userAnswers = new Array(20).fill(null);
    timeRemaining = 1200;
    
    // Generate 20 completely unique questions each time
    let generatedQuestions = [];
    const usedQuestionKeys = new Set();
    
    // Keep generating until we have 20 unique questions
    while (generatedQuestions.length < 20) {
        const newQuestions = generateAIQuestions(user);
        
        // Find unique questions that haven't been used
        newQuestions.forEach(q => {
            if (generatedQuestions.length >= 20) return;
            
            const qKey = q.q.trim().toLowerCase();
            if (!usedQuestionKeys.has(qKey)) {
                usedQuestionKeys.add(qKey);
                generatedQuestions.push(q);
            }
        });
    }
    
    questions = generatedQuestions.slice(0, 20);
    
    // Reset timer display
    document.getElementById('timer').classList.remove('warning', 'danger');
    
    updateTimer();
    displayQuestion(0);
    
    timerInterval = setInterval(updateTimer, 1000);
    
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    });
}

function calculateScore() {
    let correct = 0;
    questions.forEach((q, i) => {
        if (userAnswers[i] === q.correct) {
            correct++;
        }
    });
    return correct;
}

function submitQuiz() {
    clearInterval(timerInterval);
    
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    const level = calculateLevel(percentage);
    const rank = calculateRank(score, percentage);
    
    const user = getCurrentUser();
    const result = {
        userId: user.email,
        userName: user.fullName,
        score: score,
        total: questions.length,
        percentage: percentage,
        level: level,
        rank: rank,
        answers: userAnswers,
        questions: questions.map(q => ({ q: q.q, correct: q.correct }))
    };
    
    saveQuizResult(result);
    setCurrentUser({ ...user, lastResult: result });
    
    navigateTo('result.html');
}

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('quiz.html')) {
        startQuiz();
    }
});