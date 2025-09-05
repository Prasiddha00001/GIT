// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Fetch JSON data
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            // Populate featured movie
            if (document.getElementById('home-section')) {
                populateFeaturedMovie(data.featuredMovie);
                populateMovieGrid('popularMovies', data.popularMovies);
                populateMovieGrid('topRated', data.topRatedMovies);
            }
            
            // Populate movies page
            if (document.getElementById('movies-section')) {
                populateMovieGrid('allMovies', [...data.popularMovies, ...data.topRatedMovies]);
            }
            
            // Populate TV shows page
            if (document.getElementById('tvshows-section')) {
                populateMovieGrid('tvShows', data.tvShows);
            }
            
            // Populate coming soon page
            if (document.getElementById('comingsoon-section')) {
                populateComingSoon(data.comingSoon);
            }
        })
        .catch(error => console.error('Error loading JSON data:', error));

    // Rest of your existing code (login modal, navigation, etc.)
    // ...
});

// Helper functions to populate content from JSON
function populateFeaturedMovie(movie) {
    const featuredSection = document.querySelector('.featured-movie');
    if (!featuredSection) return;
    
    featuredSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('${movie.image}')`;
    
    const featuredInfo = featuredSection.querySelector('.featured-info');
    featuredInfo.innerHTML = `
        <h2>Featured Movie</h2>
        <h1>${data.json}</h1>
        <div class="rating">
            <i class="fas fa-star"></i>
            <span>${movie.rating}/10</span>
        </div>
        <p>${movie.description}</p>
        <button class="watch-trailer"><i class="fas fa-play"></i> Watch Trailer</button>
    `;
}

function populateMovieGrid(sectionId, items) {
    const section = document.getElementById(`${sectionId}-grid`);
    if (!section) return;
    
    section.innerHTML = items.map(item => `
        <div class="movie-card">
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
            <div class="movie-info">
                <span>${item.year || item.years || ''}</span>
                <span>${item.rating ? item.rating + '/10' : item.genre}</span>
            </div>
        </div>
    `).join('');
}

function populateComingSoon(items) {
    const grid = document.querySelector('#comingsoon-section .movies-grid');
    if (!grid) return;
    
    grid.innerHTML = items.map(item => `
        <div class="movie-card">
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
            <div class="movie-info">
                <span>${item.releaseDate}</span>
                <span>${item.genre}</span>
            </div>
        </div>
    `).join('');
}