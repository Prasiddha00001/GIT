document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const closeBtn = document.querySelector('.close-btn');
    const userProfile = document.querySelector('.user-profile');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const loginForm = document.getElementById('loginForm');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const registerBtn = document.getElementById('registerBtn');

    // Initialize the page
    initPage();

    // Main initialization function
    async function initPage() {
        // Load and display movie data
        await loadMovieData();
        
        // Set up navigation
        setupNavigation();
        
        // Set up authentication
        setupAuth();
        
        // Set up search
        setupSearch();
        
        // Set up logo click tracking
        setupLogoClick();
    }

    // Set up logo click functionality
    function setupLogoClick() {
        const logoLink = document.querySelector('.logo a');
        if (logoLink) {
            logoLink.addEventListener('click', function(e) {
                console.log('Logo clicked - navigating to homepage');
            });
        }
    }

    // Register button functionality
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginMessage('Registration successful! Redirecting...', 'success');
            
            setTimeout(() => {
                modal.style.display = 'none';
                loginForm.reset();
                document.getElementById('loginMessage').style.display = 'none';
                window.location.href = 'index.html';
            }, 1500);
        });
    }

    // Load movie data from JSON
    async function loadMovieData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const data = await response.json();
            
            // Populate sections
            createFeaturedSlider([data.featuredMovie, ...data.popularMovies.slice(0, 2)]);
            populateMovieSection('popular-movies', data.popularMovies, 'Popular This Week');
            populateMovieSection('top-rated-movies', data.topRatedMovies, 'Top Rated');
            
        } catch (error) {
            console.error('Error loading movie data:', error);
            showErrorMessage('Failed to load movie data. Please try again later.');
        }
    }

    // Create featured slider with multiple movies
    function createFeaturedSlider(movies) {
        const slider = document.getElementById('featured-slider');
        if (!slider || !movies || movies.length === 0) return;
        
        // Clear loading spinner
        slider.innerHTML = `
            <div class="slider-controls">
                <button class="slider-prev"><i class="fas fa-chevron-left"></i></button>
                <button class="slider-next"><i class="fas fa-chevron-right"></i></button>
            </div>
            <div class="slider-indicators"></div>
        `;
        
        // Add slides
        movies.forEach((movie, index) => {
            const slide = document.createElement('div');
            slide.className = `slide ${index === 0 ? 'active' : ''}`;
            slide.style.backgroundImage = `linear-gradient(to right, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.7) 100%), url('${movie.image}')`;
            slide.innerHTML = `
                <div class="slide-content">
                    <h2>Featured Movie</h2>
                    <h1>${movie.title} (${movie.year})</h1>
                    <div class="rating">
                        <i class="fas fa-star"></i>
                        <span>${movie.rating}/10 • ${movie.genre.join(', ')}</span>
                    </div>
                    <p>${movie.description}</p>
                    <button class="watch-trailer" data-movie="${movie.title}">
                        <i class="fas fa-play"></i> Watch Trailer
                    </button>
                </div>
            `;
            slider.prepend(slide);
            
            // Add indicator
            const indicators = slider.querySelector('.slider-indicators');
            const indicator = document.createElement('div');
            indicator.className = `slider-indicator ${index === 0 ? 'active' : ''}`;
            indicator.dataset.index = index;
            indicators.appendChild(indicator);
        });
        
        // Initialize slider functionality
        initSlider();
    }

    // Initialize slider functionality
    function initSlider() {
        const slides = document.querySelectorAll('.slide');
        if (slides.length === 0) return;
        
        const indicators = document.querySelectorAll('.slider-indicator');
        let currentSlide = 0;
        let slideInterval;
        
        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            indicators[currentSlide].classList.remove('active');
            
            currentSlide = (index + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            goToSlide(currentSlide + 1);
        }
        
        function prevSlide() {
            goToSlide(currentSlide - 1);
        }
        
        function startSlider() {
            slideInterval = setInterval(nextSlide, 5000);
        }
        
        startSlider();
        
        const slider = document.getElementById('featured-slider');
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        slider.addEventListener('mouseleave', startSlider);
        
        document.querySelector('.slider-next').addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            startSlider();
        });
        
        document.querySelector('.slider-prev').addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            startSlider();
        });
        
        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(parseInt(indicator.dataset.index));
                startSlider();
            });
        });
        
        document.querySelectorAll('.watch-trailer').forEach(button => {
            button.addEventListener('click', function() {
                const movieTitle = this.dataset.movie;
                alert(`Would play trailer for ${movieTitle} in a real implementation`);
            });
        });
    }

    // Navigation setup
    function setupNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage) {
                link.classList.add('active');
            }
        });
    }

    // Authentication setup
    function setupAuth() {
        updateLoginUI();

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

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
    }

    // Search setup
    function setupSearch() {
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleSearch();
            });
        }
    }

    // Authentication handlers
    function handleLogin(e) {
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
        
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', username);
        updateLoginUI();
        
        setTimeout(() => {
            modal.style.display = 'none';
            loginForm.reset();
            document.getElementById('loginMessage').style.display = 'none';
        }, 1500);
    }

    function handleLogout() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        updateLoginUI();
    }

    function updateLoginUI() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const currentUser = localStorage.getItem('currentUser');
        
        if (isLoggedIn && currentUser) {
            if (loginBtn) loginBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'block';
            if (userProfile) userProfile.style.display = 'flex';
            if (usernameDisplay) usernameDisplay.textContent = currentUser;
        } else {
            if (loginBtn) loginBtn.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'none';
            if (userProfile) userProfile.style.display = 'none';
        }
    }

    // Search handler
    function handleSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm !== '') {
            alert(`Searching for: ${searchTerm}\nThis would filter movies in a real implementation.`);
        }
    }

    // Movie section population - UPDATED TO LINK TO REVIEW PAGE
    function populateMovieSection(sectionId, movies, sectionTitle) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        
        const grid = section.querySelector('.movies-grid');
        if (!grid) return;
        
        if (sectionTitle) {
            const titleElement = section.querySelector('h2');
            if (titleElement) titleElement.textContent = sectionTitle;
        }
        
        grid.innerHTML = '';
        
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
            
            // Updated click handler to link to review page
            card.addEventListener('click', () => {
                // For Oppenheimer, link to review page with ID
                if (movie.id === 'oppenheimer') {
                    window.location.href = `review.html?id=${movie.id}`;
                } else {
                    // For other movies, show alert (replace with actual links when available)
                    alert(`You clicked on ${movie.title}\nThis would open movie details in a real app.`);
                }
            });
            
            grid.appendChild(card);
        });
    }

    // Utility functions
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
});