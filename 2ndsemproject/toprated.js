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

// Top Rated Functions
async function loadTopRatedData() {
    const topRatedGrid = document.getElementById('topRatedGrid');
    if (!topRatedGrid) return;
    
    try {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        if (!data || !data.topRatedMovies) {
            throw new Error('Invalid data format');
        }
        
        displayTopRated(data.topRatedMovies);
    } catch (error) {
        console.error('Error loading top rated data:', error);
        showErrorMessage('Failed to load top rated movies. Please try again later.');
        
        const grid = document.getElementById('topRatedGrid');
        if (grid) {
            grid.innerHTML = '<p class="no-results">Unable to load top rated movies. Please refresh the page.</p>';
        }
    }
}

function displayTopRated(movies) {
    const grid = document.getElementById('topRatedGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (!movies || movies.length === 0) {
        grid.innerHTML = '<p class="no-results">No top rated movies found</p>';
        return;
    }
    
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/300x450?text=Poster+Not+Available'">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <span>${movie.year} • ${movie.rating}/10</span>
                <span>${movie.genre.join(', ')}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            alert(`You clicked on ${movie.title}\nThis would open movie details in a real app.`);
        });
        
        grid.appendChild(card);
    });
}

function handleTopRatedSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    const movieCards = document.querySelectorAll('#topRatedGrid .movie-card');
    let foundResults = false;
    
    movieCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
            foundResults = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (!foundResults && searchTerm !== '') {
        showErrorMessage('No movies found matching your search');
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
        searchBtn.addEventListener('click', handleTopRatedSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleTopRatedSearch();
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateLoginUI();
    loadTopRatedData();
});