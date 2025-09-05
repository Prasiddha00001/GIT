document.addEventListener('DOMContentLoaded', function() {
    // Load coming soon data
    loadComingSoon();
    
    // Modal functionality
    setupModal();
    
    // Search functionality
    setupSearch();
});

function loadComingSoon() {
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            displayComingSoon(data.comingSoon);
        })
        .catch(error => {
            console.error('Error loading coming soon data:', error);
            showLoadingError('coming-soon');
        });
}

function displayComingSoon(comingSoonMovies) {
    const comingSoonSection = document.querySelector('#coming-soon .movies-grid');
    comingSoonSection.innerHTML = '';
    
    if (!comingSoonMovies || comingSoonMovies.length === 0) {
        comingSoonSection.innerHTML = '<p class="error-message">No upcoming movies found.</p>';
        return;
    }
    
    comingSoonMovies.forEach(movie => {
        const movieElement = createComingSoonMovieElement(movie);
        comingSoonSection.appendChild(movieElement);
    });
}

function createComingSoonMovieElement(movie) {
    const movieElement = document.createElement('div');
    movieElement.className = 'movie-card';
    
    movieElement.innerHTML = `
        <img src="images/${movie.image}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/300x450?text=Poster+Not+Available'">
        <div class="movie-info">
            <h3>${movie.title}</h3>
            <div class="movie-meta">
                <span class="release-date">${movie.releaseDate || 'Coming Soon'}</span>
                <span class="genre">${movie.genre || 'N/A'}</span>
            </div>
            <button class="btn details-btn">Remind Me</button>
        </div>
    `;
    
    return movieElement;
}

function showLoadingError(sectionId) {
    const section = document.querySelector(`#${sectionId} .movies-grid`);
    if (section) {
        section.innerHTML = '<p class="error-message">Failed to load upcoming movies. Please try again later.</p>';
    }
}

function setupModal() {
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtn = document.querySelector('.close-btn');
    
    // Open modal
    loginBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });
    
    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Login form handling
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        if (username && password) {
            document.getElementById('loginMessage').textContent = 'Login successful!';
            document.getElementById('loginMessage').style.color = 'green';
            
            setTimeout(() => {
                modal.style.display = 'none';
                loginBtn.style.display = 'none';
                document.getElementById('logoutBtn').style.display = 'block';
                document.querySelector('.user-profile').style.display = 'flex';
                document.getElementById('usernameDisplay').textContent = username;
                loginForm.reset();
                document.getElementById('loginMessage').textContent = '';
            }, 1000);
        } else {
            document.getElementById('loginMessage').textContent = 'Please enter both username and password.';
            document.getElementById('loginMessage').style.color = 'red';
        }
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', () => {
        document.getElementById('logoutBtn').style.display = 'none';
        document.querySelector('.user-profile').style.display = 'none';
        document.getElementById('loginBtn').style.display = 'block';
    });
    
    // Register button
    document.getElementById('registerBtn').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('loginMessage').textContent = 'Registration would be handled here.';
        document.getElementById('loginMessage').style.color = 'blue';
    });
}

function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            // In a real implementation, you would filter the movies or make an API call
            alert(`Searching for upcoming movies: ${query}`);
            searchInput.value = '';
        }
    }
}