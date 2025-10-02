// Simple in-memory storage for demonstration
let users = [];

// Add click handlers for login boxes
document.querySelectorAll('.login-box').forEach(box => {
    box.addEventListener('click', function(e) {
        // Prevent click if it's on a form element
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
            return;
        }
        
        // Navigate based on which page we're on
        const currentPage = window.location.pathname.split('/').pop();
        switch(currentPage) {
            case 'index.html':
                // On login page, show signup page
                window.location.href = 'signup.html';
                break;
            case 'signup.html':
                // On signup page, show login page
                window.location.href = 'index.html';
                break;
            case 'forgot.html':
                // On forgot page, show login page
                window.location.href = 'index.html';
                break;
        }
    });
});

// Login functionality

// Login functionality
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        alert('Login successful!');
        // In a real application, you would redirect to the dashboard
        // Here we'll just show a success message
    } else {
        alert('Invalid credentials!');
    }
});

// Signup functionality
document.getElementById('signupForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        alert('Email already exists!');
        return;
    }

    users.push({ name, email, password });
    alert('Account created successfully!');
    window.location.href = 'index.html';
});

// Forgot password functionality
document.getElementById('forgotForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('forgotEmail').value;
    const user = users.find(u => u.email === email);

    if (user) {
        alert('Password reset instructions sent to your email!');
        // In a real application, you would send an email with reset instructions
    } else {
        alert('Email not found!');
    }
});
