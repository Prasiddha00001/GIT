// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication and navigation
    setupAuthAndNavigation();
    
    // Load movie data
    loadMovieData();
});

function setupAuthAndNavigation() {
    // Check login status
    updateLoginUI();

    // Set up login modal
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const closeBtn = document.querySelector('.close-btn');
    const loginForm = document.getElementById('loginForm');

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            modal.style.display = 'block';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Set active navigation link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Set up search
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }
}

async function loadMovieData() {
    const moviesGrid = document.getElementById('moviesGrid');
    if (!moviesGrid) return;
    
    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        // Combine all movie arrays from JSON and remove duplicates
        const allMovies = [
            ...data.popularMovies,
            ...data.topRatedMovies,
        ].filter((movie, index, self) =>
            index === self.findIndex((m) => (
                m.title === movie.title
            ))
        );
        
        displayMovies(allMovies);
        
    } catch (error) {
        console.error('Error loading movie data:', error);
        showErrorMessage('Failed to load movie data. Please try again later.');
    }
}

function displayMovies(movies) {
    const grid = document.getElementById('moviesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (movies.length === 0) {
        grid.innerHTML = '<p class="no-results">No movies found</p>';
        return;
    }
    
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <span>${movie.year} • ${movie.rating}/10</span>
                <span>${movie.genre.join(', ')}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            // In a real app, redirect to movie details page
            alert(`You clicked on ${movie.title}\nThis would open movie details in a real app.`);
        });
        
        grid.appendChild(card);
    });
}

function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    if (searchTerm !== '') {
        const movieCards = document.querySelectorAll('.movie-card');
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
        
        if (!foundResults) {
            showErrorMessage('No movies found matching your search');
        }
    } else {
        // Show all movies if search is empty
        const movieCards = document.querySelectorAll('.movie-card');
        movieCards.forEach(card => {
            card.style.display = 'block';
        });
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if (username.trim() === '' || password.trim() === '') {
        showLoginMessage('Please enter both username and password', 'error');
        return;
    }
    
    if (password.length < 6) {
        showLoginMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Successful login
    showLoginMessage('Login successful!', 'success');
    
    sessionStorage.setItem('loggedInUser', username);
    updateLoginUI();
    
    setTimeout(() => {
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('loginForm').reset();
        document.getElementById('loginMessage').style.display = 'none';
    }, 1500);
}

function handleLogout() {
    sessionStorage.removeItem('loggedInUser');
    updateLoginUI();
}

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
        
        // Remove error message after 5 seconds
        setTimeout(() => {
            errorElement.remove();
        }, 5000);
    }
}