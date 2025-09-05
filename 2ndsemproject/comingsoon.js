// Authentication and UI Functions (same as tvshows.js)
function updateLoginUI() {
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userProfile = document.querySelector('.user-profile');
    const usernameDisplay = document.getElementById('usernameDisplay');
    
    if (loggedInUser) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
        if (userProfile) userProfile.style.display = 'flex';
        if (usernameDisplay) usernameDisplay.textContent = loggedInUser;
    } else {
        if (loginBtn) loginBtn.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (userProfile) userProfile.style.display = 'none';
    }
}

function showLoginMessage(message, type) {
    const loginMessage = document.getElementById('loginMessage');
    if (loginMessage) {
        loginMessage.textContent = message;
        loginMessage.style.display = 'block';
        loginMessage.style.backgroundColor = type === 'success' ? '#4CAF50' : '#f44336';
        loginMessage.style.color = 'white';
        loginMessage.style.padding = '10px';
        loginMessage.style.borderRadius = '4px';
        loginMessage.style.marginTop = '10px';
    }
}

function showErrorMessage(message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#f44336';
    errorElement.style.textAlign = 'center';
    errorElement.style.padding = '20px';
    
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.prepend(errorElement);
        setTimeout(() => {
            errorElement.remove();
        }, 5000);
    }
}

// Coming Soon Functions
async function loadComingSoonData() {
    const comingSoonGrid = document.getElementById('comingSoonGrid');
    if (!comingSoonGrid) return;
    
    try {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        if (!data || !data.comingSoon) {
            throw new Error('Invalid data format');
        }
        
        displayComingSoon(data.comingSoon);
    } catch (error) {
        console.error('Error loading coming soon data:', error);
        showErrorMessage('Failed to load upcoming releases. Please try again later.');
        
        const grid = document.getElementById('comingSoonGrid');
        if (grid) {
            grid.innerHTML = '<p class="no-results">Unable to load upcoming releases. Please refresh the page.</p>';
        }
    }
}

function displayComingSoon(comingSoon) {
    const grid = document.getElementById('comingSoonGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (!comingSoon || comingSoon.length === 0) {
        grid.innerHTML = '<p class="no-results">No upcoming releases found</p>';
        return;
    }
    
    comingSoon.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300x450?text=Poster+Not+Available'">
            <div class="movie-info">
                <h3>${item.title}</h3>
                <span>Release: ${item.releaseDate}</span>
                <span>Genre: ${item.genre}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            alert(`You clicked on ${item.title}\nThis would open details in a real app.`);
        });
        
        grid.appendChild(card);
    });
}

function handleComingSoonSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    const comingSoonCards = document.querySelectorAll('#comingSoonGrid .movie-card');
    let foundResults = false;
    
    comingSoonCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
            foundResults = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (!foundResults && searchTerm !== '') {
        showErrorMessage('No upcoming releases found matching your search');
    }
}

// Event Listeners (same as tvshows.js)
function setupEventListeners() {
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const closeBtn = document.querySelector('.close-btn');
    const loginForm = document.getElementById('loginForm');

    if (loginBtn) loginBtn.addEventListener('click', () => modal.style.display = 'block');
    if (closeBtn) closeBtn.addEventListener('click', () => modal.style.display = 'none');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username.trim() === '' || password.trim() === '') {
                showLoginMessage('Please enter both username and password', 'error');
                return;
            }
            
            if (password.length < 6) {
                showLoginMessage('Password must be at least 6 characters', 'error');
                return;
            }
            
            showLoginMessage('Login successful!', 'success');
            sessionStorage.setItem('loggedInUser', username);
            updateLoginUI();
            
            setTimeout(() => {
                modal.style.display = 'none';
                loginForm.reset();
                document.getElementById('loginMessage').style.display = 'none';
            }, 1500);
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            sessionStorage.removeItem('loggedInUser');
            updateLoginUI();
        });
    }

    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', handleComingSoonSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleComingSoonSearch();
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateLoginUI();
    loadComingSoonData();
});