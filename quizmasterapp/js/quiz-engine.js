class QuizEngine {
    static currentQuiz = null;
    static currentQuestionIndex = 0;
    static userAnswers = [];
    static timer = null;
    static timeLeft = 0;
    
    static async init() {
        if (!AuthManager.requireAuth()) return;
        
        const urlParams = new URLSearchParams(window.location.search);
        const quizId = parseInt(urlParams.get('id'));
        
        if (!quizId) {
            window.location.href = 'dashboard.html';
            return;
        }
        
        this.currentQuiz = await QuizAPI.getQuizById(quizId);
        if (!this.currentQuiz) {
            window.location.href = 'dashboard.html';
            return;
        }
        
        this.userAnswers = new Array(this.currentQuiz.questions.length).fill(null);
        document.getElementById('quizTitle').innerText = this.currentQuiz.title;
        document.getElementById('totalQuestions').innerText = this.currentQuiz.questions.length;
        this.displayQuestion();
        this.startTimer(this.currentQuiz.timeLimit * 60);
    }
    
    static displayQuestion() {
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        document.getElementById('questionText').innerText = question.text;
        document.getElementById('currentQuestion').innerText = this.currentQuestionIndex + 1;
        
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = question.options.map((option, idx) => `
            <div class="option ${this.userAnswers[this.currentQuestionIndex] === idx ? 'selected' : ''}" 
                 onclick="QuizEngine.selectAnswer(${idx})">
                <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                <span class="option-text">${option}</span>
                ${this.userAnswers[this.currentQuestionIndex] === idx ? '<i class="fas fa-check-circle"></i>' : ''}
            </div>
        `).join('');
        
        document.getElementById('prevBtn').disabled = this.currentQuestionIndex === 0;
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        
        if (this.currentQuestionIndex === this.currentQuiz.questions.length - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'flex';
        } else {
            nextBtn.style.display = 'flex';
            submitBtn.style.display = 'none';
        }
    }
    
    static selectAnswer(answerIndex) {
        this.userAnswers[this.currentQuestionIndex] = answerIndex;
        this.displayQuestion();
    }
    
    static nextQuestion() {
        if (this.currentQuestionIndex < this.currentQuiz.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }
    
    static previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }
    
    static startTimer(seconds) {
        this.timeLeft = seconds;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.submitQuiz(true);
            } else {
                this.timeLeft--;
                this.updateTimerDisplay();
            }
        }, 1000);
    }
    
    static updateTimerDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        document.getElementById('timer').innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (this.timeLeft < 60) {
            document.getElementById('timer').style.color = '#ef4444';
        }
    }
    
    static async submitQuiz(autoSubmit = false) {
        if (this.timer) clearInterval(this.timer);
        
        let score = 0;
        this.currentQuiz.questions.forEach((question, idx) => {
            if (this.userAnswers[idx] === question.correctAnswer) {
                score++;
            }
        });
        
        const percentage = (score / this.currentQuiz.questions.length) * 100;
        
        const user = AuthManager.getCurrentUser();
        const users = AuthManager.getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
            if (!users[userIndex].scores) users[userIndex].scores = [];
            users[userIndex].scores.push(percentage);
            AuthManager.saveUsers(users);
        }
        
        localStorage.setItem('quiz_results', JSON.stringify({
            quizTitle: this.currentQuiz.title,
            score: score,
            totalQuestions: this.currentQuiz.questions.length,
            percentage: percentage,
            answers: this.userAnswers,
            questions: this.currentQuiz.questions,
            timestamp: new Date().toISOString()
        }));
        
        window.location.href = 'results.html';
    }
}

document.addEventListener('DOMContentLoaded', () => QuizEngine.init());