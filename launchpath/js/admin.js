let currentQuestionType = 'quiz';

function switchAdminTab(tabId) {
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById('admin' + tabId.charAt(0).toUpperCase() + tabId.slice(1)).classList.add('active');
    
    const titles = {
        'dashboard': 'Dashboard Overview',
        'users': 'User Management',
        'results': 'Quiz Results',
        'questions': 'Question Bank Management',
        'companies': 'Company Management',
        'reviews': 'Review Management',
        'settings': 'Settings'
    };
    document.getElementById('adminTitle').textContent = titles[tabId] || 'Admin Panel';
    
    if (tabId === 'dashboard') loadDashboardStats();
    if (tabId === 'users') loadAllUsers();
    if (tabId === 'results') loadAllResults();
    if (tabId === 'questions') { loadQuestionBank(); loadTimeframeSettings(); }
    if (tabId === 'companies') loadCompanies();
    if (tabId === 'reviews') loadAllReviews();
}

function showQuestionList(type) {
    currentQuestionType = type;
    
    const quizBtn = document.getElementById('showQuizQuestionsBtn');
    const dailyBtn = document.getElementById('showDailyQuestionsBtn');
    
    if (type === 'quiz') {
        quizBtn.style.background = 'var(--primary)';
        dailyBtn.style.background = 'var(--gray)';
    } else {
        quizBtn.style.background = 'var(--gray)';
        dailyBtn.style.background = 'var(--primary)';
    }
    
    loadQuestionBank();
}

function loadDashboardStats() {
    const users = getAllUsers();
    const results = getQuizResults();
    
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalTests').textContent = results.length;
    
    if (results.length > 0) {
        const avg = Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length);
        document.getElementById('avgScore').textContent = avg + '%';
    }
    
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const activeCount = users.filter(u => new Date(u.registrationDate) > oneWeekAgo).length;
    document.getElementById('activeUsers').textContent = activeCount;
    
    loadRecentUsers();
}

function loadRecentUsers() {
    const users = getAllUsers();
    const recent = users.slice(-5).reverse();
    const tbody = document.getElementById('recentUsersBody');
    
    if (recent.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--gray);">No users registered yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = recent.map(u => `
        <tr>
            <td>${u.fullName || '-'}</td>
            <td>${u.email || '-'}</td>
            <td>${u.course || '-'}</td>
            <td>${new Date(u.registrationDate).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

function loadAllUsers() {
    const users = getAllUsers();
    let progressList = getUserProgress();
    const tbody = document.getElementById('allUsersBody');
    
    users.forEach(user => {
        const existing = progressList.find(p => p.userId === user.email);
        if (!existing) {
            progressList.push({
                userId: user.email,
                level: 'Beginner',
                coursesCompleted: 0,
                dailyTestsTaken: 0,
                skillTestsTaken: 0,
                lastUpdated: user.registrationDate
            });
        }
    });
    saveToStorage(STORAGE_KEYS.USER_PROGRESS, progressList);
    progressList = getUserProgress();
    
    updateUsersStats(users, progressList);
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" style="text-align: center; color: var(--gray);">No users registered yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = users.map(u => {
        const progress = progressList.find(p => p.userId === u.email);
        const level = progress?.level || 'Beginner';
        return `
        <tr>
            <td><strong>${u.fullName || '-'}</strong></td>
            <td>${u.email || '-'}</td>
            <td>${u.mobile || '-'}</td>
            <td>${u.course || '-'}</td>
            <td>${u.branch || '-'}</td>
            <td>${u.yearOfStudy || '-'}</td>
            <td>${u.skills || '-'}</td>
            <td>${u.interest || '-'}</td>
            <td><span class="status-badge ${level.toLowerCase()}">${level}</span></td>
            <td>
                <div style="font-size: 0.8rem;">
                    <div>📚 ${progress?.coursesCompleted || 0}</div>
                    <div>✅ ${progress?.dailyTestsTaken || 0}</div>
                    <div>🎯 ${progress?.skillTestsTaken || 0}</div>
                </div>
            </td>
            <td>${u.registrationDate ? new Date(u.registrationDate).toLocaleDateString() : '-'}</td>
            <td>
                <div style="display: flex; gap: 6px;">
                    <button class="btn btn-secondary" style="padding: 6px 10px; font-size: 0.8rem;" onclick="viewUserDetails('${u.email}')">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button class="btn" style="padding: 6px 10px; font-size: 0.8rem; background: #ef4444; color: white; border: none;" onclick="deleteUser('${u.email}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `}).join('');
}

function updateUsersStats(users, progressList) {
    document.getElementById('totalUsersCount').textContent = users.length;
    
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const activeCount = progressList.filter(p => p.lastUpdated && new Date(p.lastUpdated) > oneWeekAgo).length;
    document.getElementById('activeUsersCount').textContent = activeCount;
    
    const levels = { 'Beginner': 0, 'Intermediate': 0, 'Advanced': 0 };
    progressList.forEach(p => {
        if (levels.hasOwnProperty(p.level)) {
            levels[p.level]++;
        }
    });
    
    document.getElementById('beginnerUsersCount').textContent = levels['Beginner'];
    document.getElementById('intermediateUsersCount').textContent = levels['Intermediate'];
    document.getElementById('advancedUsersCount').textContent = levels['Advanced'];
}

function filterUsersBy(field, value) {
    const users = getAllUsers();
    const progressList = getUserProgress();
    const tbody = document.getElementById('allUsersBody');
    
    let filtered = users;
    
    if (field === 'level') {
        filtered = users.filter(u => {
            const progress = progressList.find(p => p.userId === u.email);
            return progress?.level === value;
        });
    }
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="12" style="text-align: center; color: var(--gray);">No users found with ${field}: ${value}</td></tr>`;
        return;
    }
    
    tbody.innerHTML = filtered.map(u => {
        const progress = progressList.find(p => p.userId === u.email);
        const level = progress?.level || 'Beginner';
        return `
        <tr>
            <td><strong>${u.fullName || '-'}</strong></td>
            <td>${u.email || '-'}</td>
            <td>${u.mobile || '-'}</td>
            <td>${u.course || '-'}</td>
            <td>${u.branch || '-'}</td>
            <td>${u.yearOfStudy || '-'}</td>
            <td>${u.skills || '-'}</td>
            <td>${u.interest || '-'}</td>
            <td><span class="status-badge ${level.toLowerCase()}">${level}</span></td>
            <td>
                <div style="font-size: 0.8rem;">
                    <div>📚 ${progress?.coursesCompleted || 0}</div>
                    <div>✅ ${progress?.dailyTestsTaken || 0}</div>
                    <div>🎯 ${progress?.skillTestsTaken || 0}</div>
                </div>
            </td>
            <td>${u.registrationDate ? new Date(u.registrationDate).toLocaleDateString() : '-'}</td>
            <td>
                <div style="display: flex; gap: 6px;">
                    <button class="btn btn-secondary" style="padding: 6px 10px; font-size: 0.8rem;" onclick="viewUserDetails('${u.email}')">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button class="btn" style="padding: 6px 10px; font-size: 0.8rem; background: #ef4444; color: white; border: none;" onclick="deleteUser('${u.email}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `}).join('');
}

function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    
    const users = getAllUsers().filter(u => u.email !== userId);
    saveToStorage(STORAGE_KEYS.USERS, users);
    
    const progressList = getUserProgress().filter(p => p.userId !== userId);
    saveToStorage(STORAGE_KEYS.USER_PROGRESS, progressList);
    
    loadAllUsers();
    showNotification('User deleted successfully', 'success');
}

function viewUserDetails(userId) {
    const progress = getUserProgressById(userId);
    const user = getAllUsers().find(u => u.email === userId);
    const results = getQuizResults().filter(r => r.email === userId);
    
    if (!user) {
        showNotification('User not found', 'error');
        return;
    }
    
    const content = document.getElementById('userDetailContent');
    const level = progress?.level || 'Beginner';
    const levelClass = level.toLowerCase();
    
    content.innerHTML = `
        <div class="user-detail-header">
            <div class="user-detail-avatar" style="background: linear-gradient(135deg, var(--primary), var(--secondary));">
                ${(user.fullName || 'U').split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div>
                <h3>${user.fullName || 'N/A'}</h3>
                <p style="color: var(--gray); font-size: 0.9rem;">${user.email}</p>
                <span class="status-badge ${levelClass}" style="margin-top: 8px; display: inline-block;">${level}</span>
            </div>
        </div>
        
        <h4 style="margin: 20px 0 12px; color: var(--primary); font-size: 1rem;">Personal Information</h4>
        <div class="user-detail-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="user-detail-item">
                <label>Full Name</label>
                <span>${user.fullName || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Email Address</label>
                <span>${user.email || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Mobile Number</label>
                <span>${user.mobile || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Date of Birth</label>
                <span>${user.dob || 'Not provided'}</span>
            </div>
        </div>
        
        <h4 style="margin: 24px 0 12px; color: var(--primary); font-size: 1rem;">Academic Details</h4>
        <div class="user-detail-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="user-detail-item">
                <label>Course</label>
                <span>${user.course || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Branch/Stream</label>
                <span>${user.branch || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Year of Study</label>
                <span>${user.yearOfStudy || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>College/University</label>
                <span>${user.college || 'Not provided'}</span>
            </div>
        </div>
        
        <h4 style="margin: 24px 0 12px; color: var(--primary); font-size: 1rem;">Career Information</h4>
        <div class="user-detail-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="user-detail-item">
                <label>Skills</label>
                <span style="font-size: 0.85rem;">${user.skills || 'Not provided'}</span>
            </div>
            <div class="user-detail-item">
                <label>Area of Interest</label>
                <span>${user.interest || 'Not provided'}</span>
            </div>
        </div>
        
        <h4 style="margin: 24px 0 12px; color: var(--primary); font-size: 1rem;">Activity & Progress</h4>
        <div class="user-detail-grid" style="grid-template-columns: repeat(2, 1fr);">
            <div class="user-detail-item">
                <label>Registration Date</label>
                <span>${user.registrationDate ? new Date(user.registrationDate).toLocaleDateString() : 'Not available'}</span>
            </div>
            <div class="user-detail-item">
                <label>Last Active</label>
                <span>${progress?.lastUpdated ? new Date(progress.lastUpdated).toLocaleString() : 'Never'}</span>
            </div>
        </div>
        
        <h4 style="margin: 24px 0 16px; color: var(--primary); font-size: 1rem;">Progress Statistics</h4>
        <div class="user-progress-stats" style="grid-template-columns: repeat(4, 1fr);">
            <div class="progress-stat-card">
                <i class="fa-solid fa-book" style="font-size: 20px;"></i>
                <p class="stat-number" style="font-size: 1.3rem;">${progress?.coursesCompleted || 0}</p>
                <p class="stat-label" style="font-size: 0.7rem;">Courses</p>
            </div>
            <div class="progress-stat-card">
                <i class="fa-solid fa-clipboard-check" style="font-size: 20px;"></i>
                <p class="stat-number" style="font-size: 1.3rem;">${progress?.dailyTestsTaken || 0}</p>
                <p class="stat-label" style="font-size: 0.7rem;">Daily Tests</p>
            </div>
            <div class="progress-stat-card">
                <i class="fa-solid fa-graduation-cap" style="font-size: 20px;"></i>
                <p class="stat-number" style="font-size: 1.3rem;">${progress?.skillTestsTaken || 0}</p>
                <p class="stat-label" style="font-size: 0.7rem;">Skill Tests</p>
            </div>
            <div class="progress-stat-card">
                <i class="fa-solid fa-star" style="font-size: 20px;"></i>
                <p class="stat-number" style="font-size: 1.3rem;">${results.length}</p>
                <p class="stat-label" style="font-size: 0.7rem;">Quizzes</p>
            </div>
        </div>
        
        ${results.length > 0 ? `
        <h4 style="margin: 24px 0 16px; color: var(--primary); font-size: 1rem;">Recent Quiz Results</h4>
        <div class="data-table" style="font-size: 0.9rem;">
            <table>
                <thead>
                    <tr>
                        <th>Score</th>
                        <th>Percentage</th>
                        <th>Level</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${results.slice(0, 5).map(r => `
                    <tr>
                        <td>${r.score}/${r.total}</td>
                        <td>${r.percentage}%</td>
                        <td><span class="status-badge ${r.level.toLowerCase()}">${r.level}</span></td>
                        <td>${new Date(r.date).toLocaleDateString()}</td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ` : ''}
        
        <div style="display: flex; gap: 12px; margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
            <button class="btn btn-secondary" onclick="closeUserDetailModal()" style="flex: 1;">Close</button>
            <button class="btn" onclick="resetUserProgress('${userId}')" style="flex: 1; background: var(--warning); color: white;">Reset Progress</button>
            <button class="btn" onclick="deleteUser('${userId}')" style="flex: 1; background: var(--danger); color: white;">Delete User</button>
        </div>
    `;
    
    document.getElementById('userDetailModal').style.display = 'flex';
}

function closeUserDetailModal() {
    document.getElementById('userDetailModal').style.display = 'none';
}

function resetUserProgress(userId) {
    if (!confirm('Are you sure you want to reset this user\'s progress? This cannot be undone.')) return;
    
    const progressList = getUserProgress().filter(p => p.userId !== userId);
    saveToStorage(STORAGE_KEYS.USER_PROGRESS, progressList);
    closeUserDetailModal();
    loadAllUsers();
    showNotification('User progress reset successfully', 'success');
}

function searchUsers(query) {
    const users = getAllUsers();
    const progressList = getUserProgress();
    const tbody = document.getElementById('allUsersBody');
    
    if (!query || query.trim() === '') {
        loadAllUsers();
        return;
    }
    
    const searchStr = query.toLowerCase().trim();
    const filtered = users.filter(u => {
        return (
            (u.fullName || '').toLowerCase().includes(searchStr) ||
            (u.email || '').toLowerCase().includes(searchStr) ||
            (u.mobile || '').toLowerCase().includes(searchStr) ||
            (u.course || '').toLowerCase().includes(searchStr) ||
            (u.branch || '').toLowerCase().includes(searchStr) ||
            (u.yearOfStudy || '').toLowerCase().includes(searchStr) ||
            (u.skills || '').toLowerCase().includes(searchStr) ||
            (u.interest || '').toLowerCase().includes(searchStr)
        );
    });
    
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="12" style="text-align: center; color: var(--gray);">No users found matching "${query}"</td></tr>`;
        return;
    }
    
    tbody.innerHTML = filtered.map(u => {
        const progress = progressList.find(p => p.userId === u.email);
        const level = progress?.level || 'Beginner';
        return `
        <tr>
            <td><strong>${u.fullName || '-'}</strong></td>
            <td>${u.email || '-'}</td>
            <td>${u.mobile || '-'}</td>
            <td>${u.course || '-'}</td>
            <td>${u.branch || '-'}</td>
            <td>${u.yearOfStudy || '-'}</td>
            <td>${u.skills || '-'}</td>
            <td>${u.interest || '-'}</td>
            <td><span class="status-badge ${level.toLowerCase()}">${level}</span></td>
            <td>
                <div style="font-size: 0.8rem;">
                    <div>📚 ${progress?.coursesCompleted || 0}</div>
                    <div>✅ ${progress?.dailyTestsTaken || 0}</div>
                    <div>🎯 ${progress?.skillTestsTaken || 0}</div>
                </div>
            </td>
            <td>${u.registrationDate ? new Date(u.registrationDate).toLocaleDateString() : '-'}</td>
            <td>
                <div style="display: flex; gap: 6px;">
                    <button class="btn btn-secondary" style="padding: 6px 10px; font-size: 0.8rem;" onclick="viewUserDetails('${u.email}')">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button class="btn" style="padding: 6px 10px; font-size: 0.8rem; background: #ef4444; color: white; border: none;" onclick="deleteUser('${u.email}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `}).join('');
    
    if (document.getElementById('totalUsersCount')) {
        document.getElementById('totalUsersCount').textContent = filtered.length + ' (filtered)';
    }
}

function loadAllResults() {
    const results = getQuizResults();
    const tbody = document.getElementById('resultsBody');
    
    if (results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray);">No quiz results yet</td></tr>';
        return;
    }
    
    const sorted = [...results].sort((a, b) => b.percentage - a.percentage);
    
    tbody.innerHTML = sorted.map((r, i) => `
        <tr>
            <td>${r.userName || '-'}</td>
            <td>${r.score}/${r.total}</td>
            <td>${r.percentage}%</td>
            <td><span class="status-badge ${r.level.toLowerCase()}">${r.level}</span></td>
            <td>${r.rank}</td>
            <td>${new Date(r.date).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

function loadQuestionBank() {
    let questions = currentQuestionType === 'quiz' 
        ? getFromStorage(STORAGE_KEYS.QUESTIONS) || []
        : getFromStorage(STORAGE_KEYS.DAILY_QUESTIONS) || [];
    
    const tbody = document.getElementById('questionsBody');
    
    if (questions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; color: var(--gray);">No ${currentQuestionType === 'quiz' ? 'quiz' : 'daily test'} questions yet. Click "+ Add New Question" to create one.</td></tr>`;
        return;
    }
    
    tbody.innerHTML = questions.map((q, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${q.q.substring(0, 40)}${q.q.length > 40 ? '...' : ''}</td>
            <td style="color: var(--success); font-weight: 600;">${q.options[0]}</td>
            <td>${q.options[1]}</td>
            <td>${q.options[2]}</td>
            <td>${q.options[3]}</td>
            <td>${q.category}</td>
            <td><span class="status-badge ${q.difficulty === 'beginner' ? 'completed' : q.difficulty === 'intermediate' ? 'in-progress' : 'pending'}">${q.difficulty}</span></td>
            <td>
                <button class="btn btn-secondary" style="padding: 4px 12px; font-size: 0.85rem;" onclick="deleteQuestion(${i})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteQuestion(index) {
    if (confirm('Are you sure you want to delete this question?')) {
        if (currentQuestionType === 'quiz') {
            const questions = getFromStorage(STORAGE_KEYS.QUESTIONS) || [];
            questions.splice(index, 1);
            saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
        } else {
            const questions = getFromStorage(STORAGE_KEYS.DAILY_QUESTIONS) || [];
            questions.splice(index, 1);
            saveToStorage(STORAGE_KEYS.DAILY_QUESTIONS, questions);
        }
        loadQuestionBank();
        showNotification('Question deleted', 'success');
    }
}

function showAddQuestionForm() {
    document.getElementById('addQuestionForm').style.display = 'block';
}

function hideAddQuestionForm() {
    document.getElementById('addQuestionForm').style.display = 'none';
    document.getElementById('newQuestionCategory').value = 'Web Development';
    document.getElementById('newQuestionDifficulty').value = 'beginner';
    document.getElementById('newQuestionText').value = '';
    document.getElementById('newOptionA').value = '';
    document.getElementById('newOptionB').value = '';
    document.getElementById('newOptionC').value = '';
    document.getElementById('newOptionD').value = '';
}

function addNewQuestion() {
    const questionType = document.getElementById('newQuestionType').value;
    const category = document.getElementById('newQuestionCategory').value;
    const difficulty = document.getElementById('newQuestionDifficulty').value;
    const question = document.getElementById('newQuestionText').value.trim();
    const optionA = document.getElementById('newOptionA').value.trim();
    const optionB = document.getElementById('newOptionB').value.trim();
    const optionC = document.getElementById('newOptionC').value.trim();
    const optionD = document.getElementById('newOptionD').value.trim();
    
    if (!question || !optionA || !optionB || !optionC || !optionD) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    const newQuestion = {
        q: question,
        options: [optionA, optionB, optionC, optionD],
        correct: 0,
        category: category,
        difficulty: difficulty,
        type: questionType
    };
    
    if (questionType === 'quiz') {
        const questions = getFromStorage(STORAGE_KEYS.QUESTIONS) || [];
        questions.push(newQuestion);
        saveToStorage(STORAGE_KEYS.QUESTIONS, questions);
    } else {
        const questions = getFromStorage(STORAGE_KEYS.DAILY_QUESTIONS) || [];
        questions.push(newQuestion);
        saveToStorage(STORAGE_KEYS.DAILY_QUESTIONS, questions);
    }
    
    hideAddQuestionForm();
    loadQuestionBank();
    showNotification('Question added to ' + (questionType === 'quiz' ? 'Quiz Test' : 'Daily Test') + ' successfully!', 'success');
}

const COMPANIES = [
    { name: 'Google', industry: 'Technology', openings: 'Multiple', status: 'Active' },
    { name: 'Microsoft', industry: 'Technology', openings: 'Multiple', status: 'Active' },
    { name: 'Amazon', industry: 'E-commerce', openings: 'Multiple', status: 'Active' },
    { name: 'Infosys', industry: 'IT Services', openings: 'Multiple', status: 'Active' },
    { name: 'TCS', industry: 'IT Services', openings: 'Multiple', status: 'Active' },
    { name: 'Wipro', industry: 'IT Services', openings: 'Multiple', status: 'Active' },
    { name: 'Cognizant', industry: 'IT Services', openings: 'Multiple', status: 'Active' },
    { name: 'Adobe', industry: 'Technology', openings: 'Multiple', status: 'Active' }
];

function loadCompanies() {
    const tbody = document.getElementById('companiesBody');
    
    tbody.innerHTML = COMPANIES.map(c => `
        <tr>
            <td>${c.name}</td>
            <td>${c.industry}</td>
            <td>${c.openings}</td>
            <td><span class="status-badge completed">${c.status}</span></td>
        </tr>
    `).join('');
}

function showAddCompanyModal() {
    const name = prompt('Enter company name:');
    if (!name) return;
    
    const industry = prompt('Enter industry:');
    const openings = prompt('Enter number of openings:');
    
    COMPANIES.push({
        name: name,
        industry: industry,
        openings: openings,
        status: 'Active'
    });
    
    loadCompanies();
    showNotification('Company added', 'success');
}

function loadAllReviews() {
    const reviews = getReviews();
    const container = document.getElementById('reviewsCards');
    const totalEl = document.getElementById('totalReviews');
    const avgEl = document.getElementById('avgRating');
    
    if (totalEl) totalEl.textContent = reviews.length;
    
    let avgRating = 0;
    if (reviews.length > 0) {
        avgRating = Math.round(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length * 10) / 10;
    }
    if (avgEl) avgRating.textContent = avgRating;
    
    if (!container) return;
    
    if (reviews.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--gray);"><i class="fa-solid fa-star" style="font-size: 48px; margin-bottom: 16px;"></i><p>No reviews yet</p></div>';
        return;
    }
    
    container.innerHTML = reviews.map(r => `
        <div class="review-admin-card">
            <div class="review-admin-header">
                <div class="review-admin-avatar">${r.name.split(' ').map(n => n[0]).join('').toUpperCase()}</div>
                <div class="review-admin-info">
                    <h4>${r.name}</h4>
                    <span>${r.course}</span>
                    <div class="review-admin-rating">
                        ${Array(5).fill(0).map((_, i) => `<i class="fa-solid fa-star" style="color: ${i < r.rating ? '#fbbf24' : '#d1d5db'};"></i>`).join('')}
                    </div>
                </div>
                <div class="review-admin-date">
                    ${new Date(r.date).toLocaleDateString()}
                </div>
            </div>
            <p class="review-admin-text">"${r.text}"</p>
            <div class="review-admin-actions">
                <button class="btn btn-secondary" style="padding: 8px 16px;" onclick="viewReviewDetails(${r.id})">
                    <i class="fa-solid fa-eye"></i> View
                </button>
                <button class="btn" style="padding: 8px 16px; background: #ef4444; color: white; border: none;" onclick="deleteReview(${r.id})">
                    <i class="fa-solid fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

function viewReviewDetails(reviewId) {
    const reviews = getReviews();
    const review = reviews.find(r => r.id === reviewId);
    
    if (!review) return;
    
    alert(`Review by: ${review.name}\nCourse: ${review.course}\nRating: ${review.rating}/5\nDate: ${new Date(review.date).toLocaleString()}\n\nReview:\n${review.text}`);
}

function deleteReview(reviewId) {
    if (!confirm('Are you sure you want to delete this review?')) return;
    
    const reviews = getReviews().filter(r => r.id !== reviewId);
    saveToStorage(STORAGE_KEYS.REVIEWS, reviews);
    loadAllReviews();
    showNotification('Review deleted', 'success');
}

function logoutAdmin() {
    localStorage.removeItem('admin_logged_in');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => navigateTo('../index.html'), 1000);
}

function saveAdminSettings() {
    const settings = {
        quizDuration: document.getElementById('quizDuration')?.value || 20,
        totalQuestions: document.getElementById('totalQuestions')?.value || 20,
        tabDetection: document.getElementById('tabDetection')?.checked ?? true,
        quizDetectionEnabled: document.getElementById('quizDetectionToggle')?.checked ?? true,
        autoSubmit: document.getElementById('autoSubmit')?.checked ?? true,
        dailyTestReset: document.getElementById('dailyTestReset')?.value || 24,
        maxDailyTests: document.getElementById('maxDailyTests')?.value || 3,
        dailyTestEnabled: document.getElementById('dailyTestToggle')?.checked ?? true,
        skillTestEnabled: document.getElementById('skillTestToggle')?.checked ?? true,
        minCoursesForSkillTest: document.getElementById('minCoursesForSkillTest')?.value || 3,
        libraryEnabled: true,
        totalResources: document.getElementById('totalResources')?.value || 50,
        totalCategories: document.getElementById('totalCategories')?.value || 8
    };
    
    saveToStorage(STORAGE_KEYS.TIMEFRAME, settings);
    showNotification('All settings saved successfully!', 'success');
}

function loadTimeframeSettings() {
    const settings = getTimeframe();
    
    if (document.getElementById('quizDuration')) {
        document.getElementById('quizDuration').value = settings.quizDuration || 20;
        document.getElementById('totalQuestions').value = settings.totalQuestions || 20;
    }
    if (document.getElementById('tabDetection')) {
        document.getElementById('tabDetection').checked = settings.tabDetection !== false;
    }
    if (document.getElementById('dailyTestReset')) {
        document.getElementById('dailyTestReset').value = settings.dailyTestReset || 24;
        document.getElementById('maxDailyTests').value = settings.maxDailyTests || 3;
    }
    if (document.getElementById('dailyTestToggle')) {
        document.getElementById('dailyTestToggle').checked = settings.dailyTestEnabled !== false;
    }
    if (document.getElementById('skillTestToggle')) {
        document.getElementById('skillTestToggle').checked = settings.skillTestEnabled !== false;
    }
    if (document.getElementById('quizDetectionToggle')) {
        document.getElementById('quizDetectionToggle').checked = settings.quizDetectionEnabled !== false;
    }
    if (document.getElementById('minCoursesForSkillTest')) {
        document.getElementById('minCoursesForSkillTest').value = settings.minCoursesForSkillTest || 3;
    }
    if (document.getElementById('autoSubmit')) {
        document.getElementById('autoSubmit').checked = settings.autoSubmit !== false;
    }
}

function toggleTimeframeSetting(setting) {
    const settings = getTimeframe();
    let status = '';
    
    switch(setting) {
        case 'dailyTest':
            status = document.getElementById('dailyTestToggle').checked ? 'enabled' : 'disabled';
            break;
        case 'skillTest':
            status = document.getElementById('skillTestToggle').checked ? 'enabled' : 'disabled';
            break;
        case 'quizDetection':
            status = document.getElementById('quizDetectionToggle').checked ? 'enabled' : 'disabled';
            break;
        case 'tabDetection':
            status = document.getElementById('tabDetection').checked ? 'enabled' : 'disabled';
            break;
        case 'autoSubmit':
            status = document.getElementById('autoSubmit').checked ? 'enabled' : 'disabled';
            break;
    }
    
    showNotification(setting + ' ' + status, 'success');
}

document.addEventListener('DOMContentLoaded', function() {
    initializeDefaultReviews();
    loadTimeframeSettings();
    initializeData();
    loadAllUsers();
    loadAllReviews();
    loadDashboardStats();
});

function initializeData() {
    let users = getAllUsers();
    let progressList = getUserProgress();
    
    if (users.length === 0) {
        users = [
            {
                fullName: 'John Smith',
                email: 'john.smith@example.com',
                mobile: '9876543210',
                course: 'B.Tech',
                branch: 'Computer Science',
                yearOfStudy: '3rd Year',
                skills: 'HTML, CSS, JavaScript',
                interest: 'Web Development',
                registrationDate: new Date().toISOString()
            },
            {
                fullName: 'Sarah Johnson',
                email: 'sarah.j@example.com',
                mobile: '9876543211',
                course: 'M.Sc',
                branch: 'Data Science',
                yearOfStudy: '2nd Year',
                skills: 'Python, Machine Learning',
                interest: 'AI/ML',
                registrationDate: new Date().toISOString()
            },
            {
                fullName: 'Mike Davis',
                email: 'mike.davis@example.com',
                mobile: '9876543212',
                course: 'B.E',
                branch: 'Information Technology',
                yearOfStudy: '4th Year',
                skills: 'Java, Android',
                interest: 'Mobile Development',
                registrationDate: new Date().toISOString()
            }
        ];
        saveToStorage(STORAGE_KEYS.USERS, users);
        
        progressList = [
            { userId: 'john.smith@example.com', level: 'Intermediate', coursesCompleted: 5, dailyTestsTaken: 8, skillTestsTaken: 2, lastUpdated: new Date().toISOString() },
            { userId: 'sarah.j@example.com', level: 'Beginner', coursesCompleted: 2, dailyTestsTaken: 3, skillTestsTaken: 0, lastUpdated: new Date().toISOString() },
            { userId: 'mike.davis@example.com', level: 'Advanced', coursesCompleted: 12, dailyTestsTaken: 15, skillTestsTaken: 5, lastUpdated: new Date().toISOString() }
        ];
        saveToStorage(STORAGE_KEYS.USER_PROGRESS, progressList);
    }
}