const STORAGE_KEYS = {
    USERS: 'launchpath_users',
    CURRENT_USER: 'launchpath_current_user',
    QUIZ_RESULTS: 'launchpath_quiz_results',
    SETTINGS: 'launchpath_settings',
    QUESTIONS: 'launchpath_questions',
    REVIEWS: 'launchpath_reviews',
    DAILY_QUESTIONS: 'launchpath_daily_questions',
    USER_PROGRESS: 'launchpath_user_progress',
    TIMEFRAME: 'launchpath_timeframe'
};

function getDailyQuestions() {
    return getFromStorage(STORAGE_KEYS.DAILY_QUESTIONS) || [];
}

function saveDailyQuestion(question) {
    const questions = getDailyQuestions();
    questions.push({
        ...question,
        id: Date.now(),
        date: new Date().toISOString()
    });
    saveToStorage(STORAGE_KEYS.DAILY_QUESTIONS, questions);
}

function getUserProgress() {
    return getFromStorage(STORAGE_KEYS.USER_PROGRESS) || [];
}

function updateUserProgress(userId, data) {
    const progressList = getUserProgress();
    const existingIndex = progressList.findIndex(p => p.userId === userId);
    
    if (existingIndex >= 0) {
        progressList[existingIndex] = { ...progressList[existingIndex], ...data, lastUpdated: new Date().toISOString() };
    } else {
        progressList.push({
            userId: userId,
            ...data,
            lastUpdated: new Date().toISOString()
        });
    }
    saveToStorage(STORAGE_KEYS.USER_PROGRESS, progressList);
}

function getUserProgressById(userId) {
    const progressList = getUserProgress();
    return progressList.find(p => p.userId === userId) || null;
}

function getTimeframe() {
    return getFromStorage(STORAGE_KEYS.TIMEFRAME) || {
        dailyTestReset: 24,
        dailyTestEnabled: true,
        skillTestEnabled: true,
        maxDailyTests: 3,
        minCoursesForSkillTest: 3,
        quizDuration: 20,
        totalQuestions: 20,
        tabDetection: true
    };
}

function saveTimeframe(settings) {
    const current = getTimeframe();
    saveToStorage(STORAGE_KEYS.TIMEFRAME, { ...current, ...settings });
}

function getQuizQuestions() {
    return getFromStorage(STORAGE_KEYS.QUESTIONS) || [];
}

function saveQuizQuestion(question) {
    const questions = getQuizQuestions();
    questions.push({
        ...question,
        id: Date.now(),
        date: new Date().toISOString()
    });
    saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
}

function deleteQuizQuestion(index) {
    const questions = getQuizQuestions();
    questions.splice(index, 1);
    saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
}

let currentRating = 0;

function openReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    resetReviewForm();
}

function resetReviewForm() {
    document.getElementById('reviewerName').value = '';
    document.getElementById('reviewerCourse').value = '';
    document.getElementById('reviewText').value = '';
    currentRating = 0;
    updateStarDisplay();
}

function setRating(rating) {
    currentRating = rating;
    updateStarDisplay();
}

function updateStarDisplay() {
    const stars = document.querySelectorAll('#ratingStars i');
    const ratingText = document.getElementById('ratingText');
    const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    
    stars.forEach((star, index) => {
        if (index < currentRating) {
            star.style.color = '#fbbf24';
            star.classList.add('active');
        } else {
            star.style.color = '#d1d5db';
            star.classList.remove('active');
        }
    });
    
    if (ratingText) {
        ratingText.textContent = texts[currentRating] || 'Click to rate';
    }
}

function getReviews() {
    return getFromStorage(STORAGE_KEYS.REVIEWS) || [];
}

function saveReview(review) {
    const reviews = getReviews();
    reviews.unshift({
        ...review,
        id: Date.now(),
        date: new Date().toISOString()
    });
    saveToStorage(STORAGE_KEYS.REVIEWS, reviews);
}

function submitReview() {
    const name = document.getElementById('reviewerName').value.trim();
    const course = document.getElementById('reviewerCourse').value.trim();
    const reviewText = document.getElementById('reviewText').value.trim();
    
    if (!name) {
        showNotification('Please enter your name', 'error');
        return;
    }
    if (!course) {
        showNotification('Please enter your course/background', 'error');
        return;
    }
    if (currentRating === 0) {
        showNotification('Please select a rating', 'error');
        return;
    }
    if (!reviewText) {
        showNotification('Please enter your review', 'error');
        return;
    }
    
    const review = {
        name: name,
        course: course,
        rating: currentRating,
        text: reviewText
    };
    
    saveReview(review);
    showNotification('Thank you for your review!', 'success');
    closeReviewModal();
    loadReviews();
}

function loadReviews() {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;
    
    const reviews = getReviews();
    
    if (reviews.length === 0) {
        return;
    }
    
    container.innerHTML = reviews.map(review => `
        <div class="card testimonial-card" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);">
            <i class="fa-solid fa-quote-left" style="color: #60a5fa; font-size: 24px; margin-bottom: 12px;"></i>
            <p class="testimonial-quote" style="color: rgba(255,255,255,0.9);">"${review.text}"</p>
            <div style="margin-bottom: 12px;">
                ${Array(5).fill(0).map((_, i) => `<i class="fa-solid fa-star" style="color: ${i < review.rating ? '#fbbf24' : '#d1d5db'}; font-size: 16px;"></i>`).join('')}
            </div>
            <div class="testimonial-author">
                <div class="author-avatar" style="background: linear-gradient(135deg, #3b82f6, #8b5cf6);">${review.name.split(' ').map(n => n[0]).join('').toUpperCase()}</div>
                <div class="author-info">
                    <h4 style="color: #ffffff;">${review.name}</h4>
                    <span style="color: rgba(255,255,255,0.7);">${review.course}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function navigateTo(page) {
    window.location.href = page;
}

function showNotification(message, type = 'success') {
    const existing = document.querySelector('.success-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = type === 'success' ? 'success-notification' : 'error-notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getCurrentUser() {
    return getFromStorage(STORAGE_KEYS.CURRENT_USER);
}

function setCurrentUser(user) {
    saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
}

function getAllUsers() {
    return getFromStorage(STORAGE_KEYS.USERS) || [];
}

function saveUser(userData) {
    const users = getAllUsers();
    const existingIndex = users.findIndex(u => u.email === userData.email);
    
    if (existingIndex >= 0) {
        users[existingIndex] = { ...users[existingIndex], ...userData };
    } else {
        users.push({
            ...userData,
            id: Date.now(),
            registrationDate: new Date().toISOString()
        });
    }
    
    saveToStorage(STORAGE_KEYS.USERS, users);
    setCurrentUser(userData);
}

function getQuizResults() {
    return getFromStorage(STORAGE_KEYS.QUIZ_RESULTS) || [];
}

function saveQuizResult(result) {
    const results = getQuizResults();
    results.push({
        ...result,
        id: Date.now(),
        date: new Date().toISOString()
    });
    saveToStorage(STORAGE_KEYS.QUIZ_RESULTS, results);
}

function getUserResults(userId) {
    const results = getQuizResults();
    return results.filter(r => r.userId === userId);
}

function calculateRank(score, percentage) {
    if (percentage >= 90) return 'Top Performer';
    if (percentage >= 70) return 'Skilled';
    if (percentage >= 50) return 'Growing';
    return 'Beginner';
}

function calculateLevel(percentage) {
    if (percentage >= 70) return 'Advanced';
    if (percentage >= 50) return 'Intermediate';
    return 'Beginner';
}

function logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    navigateTo('../index.html');
}

function initApp() {
    if (typeof document !== 'undefined') {
        initializeDefaultReviews();
        loadReviews();
        
        const user = getCurrentUser();
        if (user) {
            const nameDisplays = document.querySelectorAll('#userNameDisplay, #welcomeName, #panelUserName');
            nameDisplays.forEach(el => {
                if (el) el.textContent = user.fullName || user.name || 'User';
            });
        }
    }
}

function initializeDefaultReviews() {
    const existingReviews = getReviews();
    if (existingReviews.length > 0) return;
    
    const defaultReviews = [
        {
            name: 'Rahul Kumar',
            course: 'B.Tech, Computer Science',
            rating: 5,
            text: 'LaunchPath helped me discover my passion for web development and connected me with an amazing internship at a top tech company!',
            date: new Date().toISOString(),
            id: 1
        },
        {
            name: 'Priya Sharma',
            course: 'M.Sc, Data Science',
            rating: 5,
            text: 'The career assessment test was eye-opening. It helped me understand my strengths and guided me towards data science.',
            date: new Date().toISOString(),
            id: 2
        },
        {
            name: 'Amit Joshi',
            course: 'B.E, Information Technology',
            rating: 5,
            text: 'The resume analysis feature gave me actionable feedback. Within weeks, I secured placements with multiple companies!',
            date: new Date().toISOString(),
            id: 3
        }
    ];
    
    saveToStorage(STORAGE_KEYS.REVIEWS, defaultReviews);
    loadReviews();
}

document.addEventListener('DOMContentLoaded', initApp);