class Dashboard {
    static async init() {
        if (!AuthManager.requireAuth()) return;
        
        const user = AuthManager.getCurrentUser();
        if (user) {
            document.getElementById('userName').innerText = user.fullname;
            document.getElementById('userDisplay').innerHTML = `<i class="fas fa-user-circle"></i> ${user.fullname}`;
        }
        
        await this.loadQuizzes();
        this.loadUserStats();
    }
    
    static async loadQuizzes() {
        const quizGrid = document.getElementById('quizGrid');
        const quizzes = await QuizAPI.getQuizzes();
        
        if (quizzes.length === 0) {
            quizGrid.innerHTML = '<div class="no-quizzes">No quizzes available at the moment.</div>';
            return;
        }
        
        quizGrid.innerHTML = quizzes.map(quiz => `
            <div class="quiz-card" onclick="Dashboard.startQuiz(${quiz.id})">
                <h3><i class="fas fa-${quiz.icon}"></i> ${quiz.title}</h3>
                <p>${quiz.description}</p>
                <div class="quiz-meta">
                    <span><i class="fas fa-question-circle"></i> ${quiz.questions} questions</span>
                    <span><i class="fas fa-clock"></i> ${quiz.timeLimit} min</span>
                    <span><i class="fas fa-chart-line"></i> ${quiz.difficulty}</span>
                </div>
                <button class="start-quiz-btn">Start Quiz <i class="fas fa-arrow-right"></i></button>
            </div>
        `).join('');
        
        document.getElementById('totalQuizzes').innerText = quizzes.length;
    }
    
    static loadUserStats() {
        const user = AuthManager.getCurrentUser();
        const users = AuthManager.getUsers();
        const userData = users.find(u => u.id === user.id);
        
        if (userData && userData.scores && userData.scores.length > 0) {
            const scores = userData.scores;
            const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
            const best = Math.max(...scores);
            
            document.getElementById('avgScore').innerText = `${Math.round(avg)}%`;
            document.getElementById('bestScore').innerText = `${best}%`;
        }
    }
    
    static startQuiz(quizId) {
        window.location.href = `quiz.html?id=${quizId}`;
    }
}

document.addEventListener('DOMContentLoaded', () => Dashboard.init());