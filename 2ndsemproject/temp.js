// ===============================
// Movie Card Creator
// ===============================
function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  card.innerHTML = `
    <img src="${movie.image}" alt="${movie.title}" class="movie-image">
    <div class="movie-details">
      <h3 class="movie-title">${movie.title}</h3>
      <p class="movie-rating">Rating: ${movie.rating}</p>
    </div>
  `;

  return card;
}

// ===============================
// Populate Movies to Grid
// ===============================
function populateMovies(gridId, movies) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = ""; // Clear existing content

  movies.forEach(movie => {
    const card = createMovieCard(movie);
    grid.appendChild(card);
  });
}

// ===============================
// Sorting Functionality
// ===============================
function setupSorting(gridId, sortId) {
  const sortSelect = document.getElementById(sortId);
  const grid = document.getElementById(gridId);

  sortSelect.addEventListener("change", () => {
    const sortBy = sortSelect.value;
    const cards = Array.from(grid.getElementsByClassName("movie-card"));

    cards.sort((a, b) => {
      const ratingA = parseFloat(a.querySelector(".movie-rating").textContent.split(": ")[1]);
      const ratingB = parseFloat(b.querySelector(".movie-rating").textContent.split(": ")[1]);

      return sortBy === "asc" ? ratingA - ratingB : ratingB - ratingA;
    });

    grid.innerHTML = ""; // Clear grid
    cards.forEach(card => grid.appendChild(card)); // Re-append sorted cards
  });
}

// ===============================
// Featured Movie Slider
// ===============================
let currentSlide = 0;

function showSlide(index) {
  const slider = document.getElementById('featuredSlider');
  const totalSlides = slider.children.length;
  currentSlide = (index + totalSlides) % totalSlides;
  slider.style.transform = translateX(-${currentSlide * 100}%);
}

function loadFeaturedSlider(featuredData) {
  const slider = document.getElementById('featuredSlider');
  slider.innerHTML = ""; // Clear previous slides

  featuredData.forEach(item => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.style.backgroundImage = url(${item.image});

    slide.innerHTML = `
      <div class="slide-content">
        <h2>${item.title}</h2>
        <p>Rating: ${item.rating}</p>
        <p>${item.description || ''}</p>
      </div>
    `;

    slider.appendChild(slide);
  });

  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  }

  showSlide(0);

  // Optional: Auto-slide every 5 seconds
  // setInterval(() => showSlide(currentSlide + 1), 5000);
}

// ===============================
// Fetch JSON and Initialize All
// ===============================
fetch("data.json")
  .then(response => response.json())
  .then(data => {
    populateMovies("moviesGrid", data.movies);
    populateMovies("tvShowsGrid", data.tvShows);
    populateMovies("topRatedGrid", data.topRated);

    setupSorting("moviesGrid", "sortMovies");
    setupSorting("tvShowsGrid", "sortTvshows");
    setupSorting("topRatedGrid", "sortToprated");

    loadFeaturedSlider(data.featured);
  })
  .catch(error => console.error("Error loading JSON data:", error));