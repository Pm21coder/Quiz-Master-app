const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-here';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real database in production)
let users = [];
let quizzes = [
    {
        id: 1,
        title: 'JavaScript Fundamentals',
        description: 'Test your JavaScript knowledge',
        timeLimit: 15,
        questions: [
            {
                id: 1,
                text: 'What is JavaScript?',
                options: ['Styling language', 'Programming language', 'Database', 'Framework'],
                correctAnswer: 1
            },
            {
                id: 2,
                text: 'How do you declare a variable?',
                options: ['var', 'let', 'const', 'All of the above'],
                correctAnswer: 3
            }
        ]
    }
];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token.' });
        }
        req.user = user;
        next();
    });
};

// Register endpoint
app.post('/api/register', async (req, res) => {
    try {
        const { email, password, fullname } = req.body;
        
        // Validate input
        if (!email || !password || !fullname) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        // Check if user exists
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = {
            id: users.length + 1,
            email,
            fullname,
            password: hashedPassword,
            createdAt: new Date(),
            scores: []
        };
        
        users.push(newUser);
        
        res.status(201).json({ 
            success: true, 
            message: 'User registered successfully',
            user: { id: newUser.id, email: newUser.email, fullname: newUser.fullname }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Verify password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            SECRET_KEY,
            { expiresIn: '24h' }
        );
        
        res.json({
            success: true,
            token,
            user: { id: user.id, email: user.email, fullname: user.fullname }
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all quizzes (protected)
app.get('/api/quizzes', authenticateToken, (req, res) => {
    res.json(quizzes.map(q => ({
        id: q.id,
        title: q.title,
        description: q.description,
        timeLimit: q.timeLimit,
        questionCount: q.questions.length
    })));
});

// Get single quiz with questions (protected)
app.get('/api/quizzes/:id', authenticateToken, (req, res) => {
    const quiz = quizzes.find(q => q.id === parseInt(req.params.id));
    if (!quiz) {
        return res.status(404).json({ error: 'Quiz not found' });
    }
    
    // Remove correct answers for security (or send them if you check on backend)
    const quizForClient = {
        ...quiz,
        questions: quiz.questions.map(q => ({
            id: q.id,
            text: q.text,
            options: q.options
        }))
    };
    
    res.json(quizForClient);
});

// Submit quiz answers and calculate score (protected)
app.post('/api/quizzes/:id/submit', authenticateToken, async (req, res) => {
    try {
        const quiz = quizzes.find(q => q.id === parseInt(req.params.id));
        if (!quiz) {
            return res.status(404).json({ error: 'Quiz not found' });
        }
        
        const { answers } = req.body;
        let score = 0;
        
        quiz.questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswer) {
                score++;
            }
        });
        
        const percentage = (score / quiz.questions.length) * 100;
        
        // Save score to user
        const user = users.find(u => u.id === req.user.userId);
        if (user) {
            if (!user.scores) user.scores = [];
            user.scores.push({
                quizId: quiz.id,
                score: percentage,
                date: new Date()
            });
        }
        
        res.json({
            success: true,
            score,
            totalQuestions: quiz.questions.length,
            percentage
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user stats (protected)
app.get('/api/user/stats', authenticateToken, (req, res) => {
    const user = users.find(u => u.id === req.user.userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
        fullname: user.fullname,
        email: user.email,
        scores: user.scores || [],
        totalQuizzes: user.scores?.length || 0,
        averageScore: user.scores?.length ? 
            user.scores.reduce((sum, s) => sum + s.score, 0) / user.scores.length : 0
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});