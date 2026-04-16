document.addEventListener('DOMContentLoaded', function() {
    const user = getCurrentUser();
    
    if (!user || !user.lastResult) {
        document.getElementById('resultScore').textContent = 'N/A';
        document.getElementById('resultPercentage').textContent = 'No test taken';
        return;
    }
    
    const result = user.lastResult;
    const correctCount = result.score;
    const incorrectCount = result.total - result.score;
    
    document.getElementById('resultScore').textContent = `${result.score}/${result.total}`;
    document.getElementById('resultPercentage').textContent = `${result.percentage}%`;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('incorrectCount').textContent = incorrectCount;
    
    const levelEl = document.getElementById('resultLevel');
    levelEl.textContent = result.level;
    levelEl.className = 'result-level ' + result.level.toLowerCase();
    
    document.getElementById('rankBadge').textContent = result.rank;
    
    const results = getQuizResults();
    const sortedResults = results.sort((a, b) => b.percentage - a.percentage);
    const userRank = sortedResults.findIndex(r => r.userId === user.email) + 1;
    
    if (userRank > 0 && sortedResults.length > 1) {
        document.getElementById('rankBadge').textContent = `${result.rank} (Rank #${userRank} of ${sortedResults.length})`;
    }
});

function goToDashboard() {
    navigateTo('dashboard.html');
}