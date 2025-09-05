document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Highlight active nav link
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    // Close menu on link click (mobile)
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Authentication Handling
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userProfile = document.querySelector('.user-profile');
    const usernameDisplay = document.getElementById('usernameDisplay');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeButtons = document.querySelectorAll('.close-btn');
    const searchBtn = document.getElementById('searchBtn');

    // Modal handling
    loginBtn.addEventListener('click', () => {
        if (window.location.pathname.includes('review.html')) {
            localStorage.setItem('redirectAfterAuth', window.location.href);
        }
        loginModal.style.display = 'block';
        document.getElementById('username').focus();
    });

    registerBtn.addEventListener('click', () => {
        if (window.location.pathname.includes('review.html')) {
            localStorage.setItem('redirectAfterAuth', window.location.href);
        }
        registerModal.style.display = 'block';
        document.getElementById('regUsername').focus();
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        }
    });

    // Switch between modals
    document.getElementById('switchToRegisterBtn').addEventListener('click', () => {
        loginModal.style.display = 'none';
        registerModal.style.display = 'block';
        document.getElementById('regUsername').focus();
    });

    document.getElementById('switchToLoginBtn').addEventListener('click', () => {
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
        document.getElementById('username').focus();
    });

    // Authentication logic
    function updateAuthUI() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const currentUser = localStorage.getItem('currentUser');
        if (isLoggedIn && currentUser) {
            loginBtn.style.display = 'none';
            registerBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
            userProfile.style.display = 'flex';
            usernameDisplay.textContent = currentUser;
        } else {
            loginBtn.style.display = 'inline-block';
            registerBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
            userProfile.style.display = 'none';
        }
        loadReviewForm();
    }

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const loginMessage = document.getElementById('loginMessage');

        if (username.trim() === '' || password.trim() === '') {
            loginMessage.innerHTML = '<span style="color: red;">Please enter both username and password.</span>';
            loginMessage.style.display = 'block';
            return;
        }

        if (password.length < 6) {
            loginMessage.innerHTML = '<span style="color: red;">Password must be at least 6 characters.</span>';
            loginMessage.style.display = 'block';
            return;
        }

        if (users[username] && users[username].password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', username);
            loginMessage.innerHTML = '<span style="color: green;">Login successful! Redirecting...</span>';
            loginMessage.style.display = 'block';
            setTimeout(() => {
                loginModal.style.display = 'none';
                loginMessage.style.display = 'none';
                updateAuthUI();
                const redirectUrl = localStorage.getItem('redirectAfterAuth') || 'index.html';
                localStorage.removeItem('redirectAfterAuth');
                window.location.href = redirectUrl;
            }, 1500);
        } else {
            loginMessage.innerHTML = '<span style="color: red;">Invalid username or password.</span>';
            loginMessage.style.display = 'block';
        }
    });

    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const registerMessage = document.getElementById('registerMessage');
        const users = JSON.parse(localStorage.getItem('users') || '{}');

        if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
            registerMessage.innerHTML = '<span style="color: red;">Username must be 3-20 characters (letters, numbers, underscores).</span>';
            registerMessage.style.display = 'block';
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            registerMessage.innerHTML = '<span style="color: red;">Invalid email format.</span>';
            registerMessage.style.display = 'block';
            return;
        }
        if (password.length < 6) {
            registerMessage.innerHTML = '<span style="color: red;">Password must be at least 6 characters.</span>';
            registerMessage.style.display = 'block';
            return;
        }
        if (password !== confirmPassword) {
            registerMessage.innerHTML = '<span style="color: red;">Passwords do not match.</span>';
            registerMessage.style.display = 'block';
            return;
        }
        if (users[username]) {
            registerMessage.innerHTML = '<span style="color: red;">Username already exists.</span>';
            registerMessage.style.display = 'block';
            return;
        }

        users[username] = { email, password };
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', username);
        registerMessage.innerHTML = '<span style="color: green;">Registration successful! Redirecting...</span>';
        registerMessage.style.display = 'block';
        setTimeout(() => {
            registerModal.style.display = 'none';
            registerMessage.style.display = 'none';
            updateAuthUI();
            const redirectUrl = localStorage.getItem('redirectAfterAuth') || 'index.html';
            localStorage.removeItem('redirectAfterAuth');
            window.location.href = redirectUrl;
        }, 1500);
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('redirectAfterAuth');
        updateAuthUI();
    });

    // Search button handler
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const searchInput = document.getElementById('searchInput');
            const query = searchInput.value.trim();
            if (query !== '') {
                const containerId = window.location.pathname.includes('comingsoon.html') ? 'comingSoonGrid' :
                                  window.location.pathname.includes('movies.html') ? 'moviesGrid' :
                                  window.location.pathname.includes('tvshows.html') ? 'tvShowsGrid' :
                                  window.location.pathname.includes('toprated.html') ? 'topRatedGrid' :
                                  'popular-movies'; // Default to popular-movies for index.html
                const items = JSON.parse(sessionStorage.getItem(`${containerId}Items`) || '[]');
                const filteredItems = items.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));
                renderGrid(containerId, filteredItems);
            }
        });
    }

    // Fetch and render data
    async function fetchData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching data:', error);
            const container = document.getElementById('comingSoonGrid') || document.getElementById('moviesGrid') ||
                            document.getElementById('tvShowsGrid') || document.getElementById('topRatedGrid') ||
                            document.getElementById('popular-movies') || document.getElementById('top-rated-movies');
            if (container) {
                container.innerHTML = '<p>Error loading data. Please try again later.</p>';
            }
            return null;
        }
    }

    // Create featured slider with multiple movies
    function createFeaturedSlider(movies) {
        const slider = document.getElementById('featured-slider');
        if (!slider || !movies || movies.length === 0) return;

        // Clear slider and add controls
        slider.innerHTML = `
            <div class="slider-controls">
                <button class="slider-prev" aria-label="Previous slide"><i class="fas fa-chevron-left"></i></button>
                <button class="slider-next" aria-label="Next slide"><i class="fas fa-chevron-right"></i></button>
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
                    <a href="review.html?id=${movie.id}" class="watch-trailer">View Details</a>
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

        document.querySelector('.slider-prev').addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            startSlider();
        });

        document.querySelector('.slider-next').addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            startSlider();
        });

        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(parseInt(indicator.dataset.index));
                startSlider();
            });
        });
    }

    function renderGrid(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        if (!items || items.length === 0) {
            container.innerHTML = '<p>No items available.</p>';
            return;
        }
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.innerHTML = `
                <a href="review.html?id=${item.id}">
                    <img src="${item.image}" alt="${item.title} poster" loading="lazy">
                    <div class="movie-info">
                        <h3>${item.title}</h3>
                        <p>${containerId === 'comingSoonGrid' ? 'Release Date' : 'Year'}: ${item.releaseDate || item.year || 'N/A'}</p>
                        ${containerId !== 'comingSoonGrid' ? `<p>Rating: ${item.rating || 'N/A'}</p>` : ''}
                        <p>Genre: ${item.genre ? item.genre.join(', ') : 'N/A'}</p>
                        <p>${item.description || 'No description available.'}</p>
                    </div>
                </a>
            `;
            container.appendChild(card);
        });
        // Store items in sessionStorage for search functionality
        sessionStorage.setItem(`${containerId}Items`, JSON.stringify(items));
    }

    function setupSearch(containerId, items) {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const filteredItems = items.filter(item =>
                item.title.toLowerCase().includes(query)
            );
            renderGrid(containerId, filteredItems);
        });
    }

    function setupSorting(containerId, items) {
        const sortSelect = document.getElementById(`sort${containerId.replace(/-/g, '')}`);
        if (!sortSelect) return;
        sortSelect.addEventListener('change', () => {
            const sortedItems = [...items];
            if (sortSelect.value === 'year-asc' || sortSelect.value === 'releaseDate-asc') {
                sortedItems.sort((a, b) => {
                    const dateA = new Date(a.releaseDate || a.year || '01/01/3000');
                    const dateB = new Date(b.releaseDate || b.year || '01/01/3000');
                    return dateA - dateB;
                });
            } else if (sortSelect.value === 'year-desc' || sortSelect.value === 'releaseDate-desc') {
                sortedItems.sort((a, b) => {
                    const dateA = new Date(a.releaseDate || a.year || '01/01/3000');
                    const dateB = new Date(b.releaseDate || b.year || '01/01/3000');
                    return dateB - dateA;
                });
            } else if (sortSelect.value === 'rating-desc') {
                sortedItems.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            }
            renderGrid(containerId, sortedItems);
        });
    }

    async function loadPageContent() {
        const data = await fetchData();
        if (!data) {
            console.error('Failed to load data.json');
            return;
        }

        if (window.location.pathname.includes('movies.html')) {
            renderGrid('moviesGrid', data.popularMovies);
            setupSearch('moviesGrid', data.popularMovies);
            setupSorting('moviesGrid', data.popularMovies);
        } else if (window.location.pathname.includes('tvshows.html')) {
            renderGrid('tvShowsGrid', data.tvShows);
            setupSearch('tvShowsGrid', data.tvShows);
            setupSorting('tvShowsGrid', data.tvShows);
        } else if (window.location.pathname.includes('toprated.html')) {
            renderGrid('topRatedGrid', data.topRatedMovies);
            setupSearch('topRatedGrid', data.topRatedMovies);
            setupSorting('topRatedGrid', data.topRatedMovies);
        } else if (window.location.pathname.includes('comingsoon.html')) {
            renderGrid('comingSoonGrid', data.comingSoon);
            setupSearch('comingSoonGrid', data.comingSoon);
            setupSorting('comingSoonGrid', data.comingSoon);
        } else if (window.location.pathname.includes('index.html')) {
            renderGrid('popular-movies', data.popularMovies);
            renderGrid('top-rated-movies', data.topRatedMovies);
            setupSearch('popular-movies', data.popularMovies);
            setupSearch('top-rated-movies', data.topRatedMovies);
            setupSorting('popular-movies', data.popularMovies);
            setupSorting('top-rated-movies', data.topRatedMovies);
            createFeaturedSlider([data.featuredMovie, ...data.popularMovies.slice(0, 2)]);
        } else if (window.location.pathname.includes('review.html')) {
            loadReviewPage();
        }
    }

    async function loadReviewPage() {
        const urlParams = new URLSearchParams(window.location.search);
        const mediaId = urlParams.get('id');
        if (!mediaId) return;

        try {
            const response = await fetch('reviews.json');
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            const reviewsData = await response.json();
            const media = reviewsData[mediaId];
            if (media) {
                document.getElementById('mediaPoster').src = media.poster || 'https://via.placeholder.com/300x450';
                document.getElementById('mediaTitle').textContent = media.title;
                document.getElementById('mediaYear').textContent = media.year || media.releaseDate || 'N/A';
                document.getElementById('mediaRuntime').textContent = media.runtime || 'N/A';
                document.getElementById('mediaRating').textContent = media.rating ? `⭐ ${media.rating}` : 'N/A';
                document.getElementById('mediaRatingValue').textContent = media.rating || 'N/A';
                document.getElementById('mediaRatingCount').textContent = media.ratingCount || '0';
                document.getElementById('mediaDirector').textContent = media.director || 'N/A';
                document.getElementById('mediaWriters').textContent = media.writers || 'N/A';
                document.getElementById('mediaStars').textContent = media.stars || 'N/A';
                document.getElementById('mediaPlot').textContent = media.plot || 'No plot available.';
                const reviewsList = document.getElementById('reviewsList');
                reviewsList.innerHTML = media.reviews ? media.reviews.map(review => `
                    <div class="review">
                        <p><strong>${review.user}</strong> (${review.rating}/10)</p>
                        <p>${review.comment}</p>
                    </div>
                `).join('') : '<p>No reviews yet.</p>';
            } else {
                document.getElementById('reviewsList').innerHTML = '<p>No reviews available for this media.</p>';
            }
        } catch (error) {
            console.error('Error fetching reviews:', error);
            document.getElementById('reviewsList').innerHTML = '<p>Error loading reviews.</p>';
        }

        loadReviewForm();
    }

    function loadReviewForm() {
        const reviewFormContainer = document.getElementById('reviewFormContainer');
        if (!reviewFormContainer) return;
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (isLoggedIn) {
            reviewFormContainer.innerHTML = `
                <h3>Submit Your Review</h3>
                <form id="submitReviewForm">
                    <div class="form-group">
                        <label for="rating">Rating (1-10)</label>
                        <input type="number" id="rating" min="1" max="10" required aria-required="true">
                    </div>
                    <div class="form-group">
                        <label for="comment">Comment</label>
                        <textarea id="comment" placeholder="Write your review..." required aria-required="true"></textarea>
                    </div>
                    <button type="submit" class="submit-btn">Submit Review</button>
                </form>
            `;
            document.getElementById('submitReviewForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const rating = document.getElementById('rating').value;
                const comment = document.getElementById('comment').value;
                const user = localStorage.getItem('currentUser');
                console.log('Review submitted:', { rating, comment, user });
                // Add backend integration here
                document.getElementById('submitReviewForm').reset();
                alert('Review submitted successfully!');
            });
        } else {
            reviewFormContainer.innerHTML = `
                <p>Please <button id="loginPromptBtn">login</button> or <button id="registerPromptBtn">register</button> to submit a review.</p>
            `;
            document.getElementById('loginPromptBtn').addEventListener('click', () => {
                localStorage.setItem('redirectAfterAuth', window.location.href);
                loginModal.style.display = 'block';
                document.getElementById('username').focus();
            });
            document.getElementById('registerPromptBtn').addEventListener('click', () => {
                localStorage.setItem('redirectAfterAuth', window.location.href);
                registerModal.style.display = 'block';
                document.getElementById('regUsername').focus();
            });
        }
    }

    // Initialize page
    updateAuthUI();
    loadPageContent();
});