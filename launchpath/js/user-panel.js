document.addEventListener('DOMContentLoaded', function() {
    const user = getCurrentUser();
    
    if (!user) {
        navigateTo('registration.html');
        return;
    }
    
    document.getElementById('panelUserName').textContent = user.fullName || 'User';
    document.getElementById('panelUserEmail').textContent = user.email || '-';
    document.getElementById('userAvatar').textContent = (user.fullName || 'U').charAt(0).toUpperCase();
    
    document.getElementById('profileName').textContent = user.fullName || '-';
    document.getElementById('profileEmail').textContent = user.email || '-';
    document.getElementById('profileMobile').textContent = user.mobile || '-';
    document.getElementById('profileCourse').textContent = user.course || '-';
    document.getElementById('profileBranch').textContent = user.branch || '-';
    document.getElementById('profileYear').textContent = user.yearOfStudy || '-';
    document.getElementById('profileSkills').textContent = user.skills || '-';
    document.getElementById('profileInterest').textContent = user.interest || '-';
    
    loadUserRecords();
});

function loadUserRecords() {
    const user = getCurrentUser();
    const results = getQuizResults();
    const userResults = results.filter(r => r.userId === user.email);
    
    // Get AI test results
    const dailyTests = JSON.parse(localStorage.getItem('launchpath_daily_tests') || '[]');
    const skillTests = JSON.parse(localStorage.getItem('launchpath_skill_tests') || '[]');
    const allAiTests = [...dailyTests, ...skillTests].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Get certificates
    const certificates = JSON.parse(localStorage.getItem('launchpath_certificates') || '[]');
    
    // Calculate stats
    const totalTests = userResults.length + allAiTests.length;
    const allScores = [...userResults.map(r => r.percentage), ...allAiTests.map(t => t.score)];
    const avgScore = allScores.length > 0 ? Math.round(allScores.reduce((sum, s) => sum + s, 0) / allScores.length) : 0;
    
    // Calculate improvement
    let improvementScore = 0;
    if (allAiTests.length >= 2) {
        const sorted = [...allAiTests].sort((a, b) => new Date(a.date) - new Date(b.date));
        const first = sorted[0].score;
        const last = sorted[sorted.length - 1].score;
        improvementScore = Math.round(((last - first) / Math.max(first, 1)) * 100);
    }
    
    // Skills count
    const skillsCount = user.skills ? user.skills.split(',').filter(s => s.trim()).length : 0;
    
    // Update stat cards
    document.getElementById('totalTests').textContent = totalTests;
    document.getElementById('avgScore').textContent = avgScore + '%';
    document.getElementById('skillsCount').textContent = skillsCount;
    document.getElementById('improvementScore').textContent = (improvementScore > 0 ? '+' : '') + improvementScore + '%';
    document.getElementById('certCount').textContent = certificates.length;
    
    // Update last result info
    const lastQuiz = userResults[userResults.length - 1];
    const lastAi = allAiTests[0];
    
    if (lastAi) {
        document.getElementById('userScore').textContent = `${lastAi.score}%`;
        document.getElementById('userRank').textContent = lastAi.score >= 90 ? 'Top Performer' : lastAi.score >= 70 ? 'Skilled' : lastAi.score >= 50 ? 'Growing' : 'Beginner';
        document.getElementById('userLevel').textContent = lastAi.score >= 70 ? 'Advanced' : lastAi.score >= 50 ? 'Intermediate' : 'Beginner';
    } else if (lastQuiz) {
        document.getElementById('userScore').textContent = `${lastQuiz.score}/${lastQuiz.total}`;
        document.getElementById('userRank').textContent = lastQuiz.rank || '-';
        document.getElementById('userLevel').textContent = lastQuiz.level || '-';
    } else {
        document.getElementById('userScore').textContent = 'Not taken';
        document.getElementById('userRank').textContent = '-';
        document.getElementById('userLevel').textContent = '-';
    }
    
    // Load progress graph
    loadProgressGraph(allAiTests);
    
    // Load history sections
    loadHistorySections(user, certificates);
    
    // Load certificates
    loadCertificates(certificates);
    
    // Load Test Records (both quiz and AI tests)
    loadTestRecords(userResults, allAiTests);
}

function loadProgressGraph(tests) {
    const container = document.getElementById('progressChart');
    const days = [];
    const today = new Date();
    
    // Get last 7 days
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dayScore = tests
            .filter(t => new Date(t.date).toDateString() === date.toDateString())
            .map(t => t.score);
        const avgDayScore = dayScore.length > 0 ? Math.round(dayScore.reduce((sum, s) => sum + s, 0) / dayScore.length) : 0;
        days.push({ name: dayName, score: avgDayScore });
    }
    
    const maxScore = Math.max(...days.map(d => d.score), 1);
    
    container.innerHTML = days.map(d => {
        const height = d.score > 0 ? (d.score / maxScore) * 80 + 20 : 20;
        const color = d.score >= 70 ? '#10b981' : d.score >= 50 ? '#f59e0b' : d.score > 0 ? '#ef4444' : '#e2e8f0';
        return `
            <div class="progress-bar-chart">
                <div class="bar" style="height: ${height}px; background: ${color};"></div>
                <span class="bar-label">${d.name}</span>
                ${d.score > 0 ? `<span style="font-size: 10px; color: var(--gray);">${d.score}%</span>` : ''}
            </div>
        `;
    }).join('');
}

function loadHistorySections(user, certificates) {
    const interest = user.interest || 'Web Development';
    
    // Courses in progress
    const coursesInProgress = document.getElementById('coursesInProgress');
    coursesInProgress.innerHTML = `
        <div style="padding: 12px; background: var(--light); border-radius: 8px; display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 24px;">📚</span>
            <div>
                <span style="font-weight: 600;">${interest} Fundamentals</span>
                <span style="display: block; font-size: 0.85rem; color: var(--gray);">In Progress - 40%</span>
            </div>
        </div>
    `;
    
    // Completed courses
    const completedCourses = document.getElementById('completedCourses');
    if (certificates.length > 0) {
        completedCourses.innerHTML = certificates.map(c => `
            <div style="padding: 12px; background: var(--light); border-radius: 8px; display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 24px;">✅</span>
                <div>
                    <span style="font-weight: 600;">${c.skill} Complete</span>
                    <span style="display: block; font-size: 0.85rem; color: var(--gray);">Score: ${c.score}%</span>
                </div>
            </div>
        `).join('');
    } else {
        completedCourses.innerHTML = '<p style="color: var(--gray); font-size: 0.9rem;">Complete a skill test to earn your first certificate!</p>';
    }
    
    // Skills learning
    const skillsLearning = document.getElementById('skillsLearning');
    const skills = user.skills ? user.skills.split(',').map(s => s.trim()).filter(s => s) : [];
    if (skills.length > 0) {
        skillsLearning.innerHTML = skills.slice(0, 3).map(s => `
            <div style="padding: 12px; background: var(--light); border-radius: 8px; display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 24px;">📖</span>
                <span style="font-weight: 600;">${s}</span>
            </div>
        `).join('');
    } else {
        skillsLearning.innerHTML = `<p style="color: var(--gray); font-size: 0.9rem;">Add skills in your profile</p>`;
    }
    
    // Skills completed (based on certificates)
    const skillsCompleted = document.getElementById('skillsCompleted');
    if (certificates.length > 0) {
        skillsCompleted.innerHTML = certificates.map(c => `
            <div style="padding: 12px; background: var(--light); border-radius: 8px; display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 24px;">🏆</span>
                <div>
                    <span style="font-weight: 600;">${c.skill}</span>
                    <span style="display: block; font-size: 0.85rem; color: var(--gray);">Certified</span>
                </div>
            </div>
        `).join('');
    } else {
        skillsCompleted.innerHTML = '<p style="color: var(--gray); font-size: 0.9rem;">Pass skill tests to complete skills</p>';
    }
}

function loadCertificates(certificates) {
    const container = document.getElementById('certificatesList');
    
    if (certificates.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 30px; background: var(--light); border-radius: 12px;">
                <p style="font-size: 3rem; margin-bottom: 12px;">🏆</p>
                <p style="color: var(--gray);">No certificates earned yet</p>
                <p style="font-size: 0.85rem; color: var(--gray);">Score 70%+ in Skill Completion Tests to earn certificates!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = certificates.map(cert => `
        <div class="certificate-card">
            <span class="certificate-icon">🏆</span>
            <div class="certificate-info">
                <span class="certificate-name">${cert.skill} - Skill Completion Certificate</span>
                <span class="certificate-date">Earned: ${new Date(cert.date).toLocaleDateString()}</span>
                <span class="certificate-id">Certificate ID: ${cert.certificateId}</span>
            </div>
            <button class="btn btn-secondary" onclick="downloadCertificate('${cert.certificateId}')" style="padding: 8px 16px; font-size: 14px;">Download</button>
        </div>
    `).join('');
}

function downloadCertificate(certId) {
    const certificates = JSON.parse(localStorage.getItem('launchpath_certificates') || '[]');
    const cert = certificates.find(c => c.certificateId === certId);
    if (!cert) return;
    
    const certContent = `
CERTIFICATE OF COMPLETION
==========================

This is to certify that you have successfully completed
the ${cert.skill} Skill Assessment

Score: ${cert.score}%
Date: ${new Date(cert.date).toLocaleDateString()}
Certificate ID: ${cert.certificateId}

Congratulations on your achievement!
Keep Learning, Keep Growing!

- LaunchPath Career Guidance Hub
    `;
    
    const blob = new Blob([certContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LaunchPath_Certificate_${certId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function loadTestRecords(quizResults, aiTests) {
    const container = document.getElementById('testRecordsList');
    
    const allTests = [
        ...quizResults.map(r => ({ ...r, type: 'Quiz', score: r.percentage, date: r.date })),
        ...aiTests.map(t => ({ ...t, type: t.type }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (allTests.length === 0) {
        container.innerHTML = `
            <div style="padding: 20px; background: var(--light); border-radius: 12px; text-align: center;">
                <p style="font-size: 2rem; margin-bottom: 8px;">📝</p>
                <p style="color: var(--gray);">No test records yet</p>
                <p style="font-size: 0.85rem; color: var(--gray);">Take your first test to see your progress</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = allTests.slice(0, 10).map((r, index) => {
        const status = r.score >= 70 ? '🟢' : r.score >= 50 ? '🟡' : '🔴';
        return `
            <div style="padding: 16px; background: var(--light); border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span>${status}</span>
                        <span style="font-weight: 600;">${r.type === 'Skill Completion' ? 'Skill Test' : r.type === 'Daily' ? 'Daily Test' : 'Quiz'}</span>
                        <span style="background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">${r.score}%</span>
                    </div>
                    <p style="color: var(--gray); font-size: 0.85rem; margin-top: 4px;">
                        ${r.type === 'Quiz' ? `Score: ${r.score}/${r.total}` : `${r.correct || 0} correct, ${(r.total || 10) - (r.correct || 0)} wrong`} | ${r.interest || 'General'}
                    </p>
                </div>
                <div style="text-align: right;">
                    <p style="color: var(--gray); font-size: 0.85rem;">${new Date(r.date).toLocaleDateString()}</p>
                </div>
            </div>
        `;
    }).join('');
}