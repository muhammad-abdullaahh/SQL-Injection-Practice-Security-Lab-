// Mock Database
const USERS = [
    { username: "admin", password: "1234" }
];

document.addEventListener('DOMContentLoaded', () => {
    
    // Login Form Logic
    const loginForm = document.getElementById('loginForm');
    const queryDisplay = document.getElementById('queryDisplay');
    const sqlText = document.getElementById('sqlText');
    const messageDiv = document.getElementById('loginMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // SECURE: Using a Parameterized Query (Simulation)
            // Notice how the user input is NOT part of the query string itself.
            // We use '?' placeholders to tell the database exactly what is data and what is code.
            const secureQuery = `SELECT * FROM users WHERE username = ? AND password = ?;`;
            const parameters = `[Parameters: username="${username}", password="${password}"]`;
            
            queryDisplay.style.display = 'block';
            sqlText.innerHTML = `<span style="color: #10b981;">${secureQuery}</span><br><span style="color: #94a3b8;">${parameters}</span>`;

            // SECURE EXECUTION: Exact match only
            if (secureLoginCheck(username, password)) {
                messageDiv.style.color = "#10b981"; // Green
                messageDiv.textContent = "SUCCESS: Logged in securely!";
                messageDiv.innerHTML += "<br><small style='color: #64748b'>Redirecting to dashboard...</small>";
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                messageDiv.style.color = "#ef4444"; // Red
                messageDiv.textContent = "FAILURE: Invalid credentials.";
                messageDiv.innerHTML += "<br><small style='color: #64748b'>SQL Injection blocked. Only exact credentials work now.</small>";
            }
        });
    }

    // Secure check logic (No more vulnerability patterns)
    function secureLoginCheck(user, pass) {
        // This simulates a database searching for an EXACT match
        // Input like "' OR 1=1" is treated as a literal string and won't match "admin"
        return user === "admin" && pass === "1234";
    }

    // Admin Panel Login Logic
    const adminForm = document.getElementById('adminLoginForm');
    if (adminForm) {
        adminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('adminUsername').value;
            const pass = document.getElementById('adminPassword').value;
            const adminMsg = document.getElementById('adminMessage');
            const adminContent = document.getElementById('adminContent');

            if (user === "admin" && pass === "1234") {
                adminMsg.style.color = "#10b981";
                adminMsg.textContent = "Authorization Granted.";
                adminForm.style.display = "none";
                adminContent.style.display = "block";
            } else {
                adminMsg.style.color = "#ef4444";
                adminMsg.textContent = "Access Denied.";
            }
        });
    }

    // Contact Form Logic
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Message sent! Thank you, ${name}.`);
            contactForm.reset();
        });
    }
});
