// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userProfile = document.querySelector('.user-profile');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const loginModal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-btn');
    const loginForm = document.getElementById('loginForm');
    const registerBtn = document.getElementById('registerBtn');
    const loginMessage = document.getElementById('loginMessage');
    
    // Check if user is logged in (in a real app, this would check with a server)
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUser = localStorage.getItem('currentUser');
    
    // Update UI based on login status
    function updateAuthUI() {
        if (isLoggedIn && currentUser) {
            loginBtn.style.display = 'none';
            logoutBtn.style.display = 'block';
            userProfile.style.display = 'flex';
            usernameDisplay.textContent = currentUser;
        } else {
            loginBtn.style.display = 'block';
            logoutBtn.style.display = 'none';
            userProfile.style.display = 'none';
        }
    }
    
    // Initialize UI
    updateAuthUI();
    
    // Login button click
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'block';
    });
    
    // Close modal
    closeBtn.addEventListener('click', function() {
        loginModal.style.display = 'none';
        loginMessage.textContent = '';
    });
    
    // Click outside modal to close
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
            loginMessage.textContent = '';
        }
    });
    
    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation (in a real app, this would call an API)
        if (username && password) {
            // Simulate successful login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', username);
            
            // Update UI
            updateAuthUI();
            
            // Close modal and reset form
            loginModal.style.display = 'none';
            loginForm.reset();
            loginMessage.textContent = '';
            
            // Reload the review form
            loadReviewForm();
        } else {
            loginMessage.textContent = 'Please enter both username and password';
            loginMessage.style.color = 'red';
        }
    });
    
    // Register button click
    registerBtn.addEventListener('click', function() {
        // In a real app, this would open a registration form
        loginMessage.textContent = 'Registration feature coming soon!';
        loginMessage.style.color = '#f5c518';
    });
    
    // Logout button click
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        updateAuthUI();
        loadReviewForm(); // Update review form visibility
    });
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            alert(`Searching for: ${query}`);
            // In a real app, this would redirect to search results
            // window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
});