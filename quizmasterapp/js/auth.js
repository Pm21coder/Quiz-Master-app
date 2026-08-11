// Authentication Module
const AUTH_CONFIG = {
    STORAGE_KEY: 'quiz_app_users',
    SESSION_KEY: 'quiz_current_user',
    TOKEN_KEY: 'auth_token'
};

class AuthManager {
    static getUsers() {
        const users = localStorage.getItem(AUTH_CONFIG.STORAGE_KEY);
        return users ? JSON.parse(users) : [];
    }

    static saveUsers(users) {
        localStorage.setItem(AUTH_CONFIG.STORAGE_KEY, JSON.stringify(users));
    }

    static register(fullname, email, password) {
        if (!fullname || fullname.trim().length < 2) {
            return { success: false, message: 'Please enter a valid full name' };
        }
        if (!email || !email.includes('@')) {
            return { success: false, message: 'Please provide a valid email' };
        }
        if (!password || password.length < 5) {
            return { success: false, message: 'Password must be at least 5 characters' };
        }

        const users = this.getUsers();
        const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (existing) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = {
            id: Date.now().toString(),
            fullname: fullname.trim(),
            email: email.toLowerCase(),
            password: password,
            createdAt: new Date().toISOString(),
            scores: []
        };

        users.push(newUser);
        this.saveUsers(users);
        
        return { success: true, message: 'Registration successful! Please login.' };
    }

    static login(email, password, rememberMe = false) {
        const users = this.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        
        if (!user) {
            return { success: false, message: 'Invalid email or password' };
        }

        const sessionData = {
            id: user.id,
            email: user.email,
            fullname: user.fullname,
            loginTime: new Date().toISOString()
        };

        if (rememberMe) {
            localStorage.setItem(AUTH_CONFIG.SESSION_KEY, JSON.stringify(sessionData));
        } else {
            sessionStorage.setItem(AUTH_CONFIG.SESSION_KEY, JSON.stringify(sessionData));
        }

        return { success: true, user: sessionData };
    }

    static logout() {
        sessionStorage.removeItem(AUTH_CONFIG.SESSION_KEY);
        localStorage.removeItem(AUTH_CONFIG.SESSION_KEY);
        localStorage.removeItem(AUTH_CONFIG.TOKEN_KEY);
        window.location.href = 'index.html';
    }

    static getCurrentUser() {
        const session = sessionStorage.getItem(AUTH_CONFIG.SESSION_KEY);
        const localSession = localStorage.getItem(AUTH_CONFIG.SESSION_KEY);
        
        if (session) return JSON.parse(session);
        if (localSession) return JSON.parse(localSession);
        return null;
    }

    static isAuthenticated() {
        return this.getCurrentUser() !== null;
    }

    static requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
}

// Global logout function
function logout() {
    AuthManager.logout();
}

// DOM Event Handlers
document.addEventListener('DOMContentLoaded', () => {
    const loginTab = document.getElementById('loginTabBtn');
    const registerTab = document.getElementById('registerTabBtn');
    const loginContainer = document.getElementById('loginFormContainer');
    const registerContainer = document.getElementById('registerFormContainer');

    if (loginTab && registerTab) {
        loginTab.addEventListener('click', () => {
            loginContainer.style.display = 'block';
            registerContainer.style.display = 'none';
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
        });

        registerTab.addEventListener('click', () => {
            loginContainer.style.display = 'none';
            registerContainer.style.display = 'block';
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe')?.checked || false;

            const result = AuthManager.login(email, password, rememberMe);
            
            if (result.success) {
                showMessage('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showMessage(result.message, 'error');
            }
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('regFullname').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('regConfirmPassword').value;
            const termsAccepted = document.getElementById('termsCheckbox').checked;

            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                return;
            }

            if (!termsAccepted) {
                showMessage('Please accept the terms and conditions', 'error');
                return;
            }

            const result = AuthManager.register(fullname, email, password);
            
            if (result.success) {
                showMessage(result.message, 'success');
                setTimeout(() => {
                    document.getElementById('loginTabBtn').click();
                    document.getElementById('loginEmail').value = email;
                }, 1500);
            } else {
                showMessage(result.message, 'error');
            }
        });
    }

    const forgotLink = document.getElementById('forgotMock');
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            showMessage('Please contact support@quizmaster.com to reset your password', 'info');
        });
    }
});

function showMessage(message, type) {
    const msgDiv = document.getElementById('globalMessage');
    if (msgDiv) {
        msgDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i> ${message}`;
        msgDiv.className = `message-area ${type}-msg`;
        
        setTimeout(() => {
            if (msgDiv.className.includes(`${type}-msg`)) {
                msgDiv.innerHTML = '<i class="fas fa-shield-alt"></i> Secure authentication demo';
                msgDiv.className = 'message-area info-msg';
            }
        }, 3000);
    }
}

// Seed demo user
const demoUser = AuthManager.getUsers().find(u => u.email === 'demo@quiz.com');
if (!demoUser) {
    AuthManager.register('Demo User', 'demo@quiz.com', 'quiz123');
}