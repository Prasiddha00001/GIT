// Example local version of data.json
const data = {
  mostViewed: [
    {
      id: "oppenheimer",
      title: "Oppenheimer",
      year: 2023,
      rating: 8.6,
      description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
      image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@.jpg"
    },
    {
      id: "the-dark-knight",
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      description: "Batman faces his toughest enemy yet, the Joker, in a psychological battle of chaos and justice.",
      image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@.jpg"
    },
    {
      id: "everything-everywhere-all-at-once",
      title: "Everything Everywhere All at Once",
      year: 2022,
      rating: 8.8,
      description: "A Chinese immigrant discovers the multiverse in an epic journey to save existence.",
      image: "https://m.media-amazon.com/images/M/MV5BYTdiOTIyZTQtNmQ1OS00NjZlLWIyMTgtYzk5Y2M3ZDVmMDk1XkEyXkFqcGdeQXVyMTAzMDg4NzU0._V1_FMjpg_UX1000_.jpg"
    }
  ]
};

const sliderContainer = document.getElementById('sliderSlides');
const indicatorsContainer = document.getElementById('sliderIndicators');
let currentSlide = 0;
let interval;

// Render slides
data.mostViewed.forEach((item, index) => {
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.style.backgroundImage = `url('${item.image}')`;
  slide.innerHTML = `
    <div class="slide-content">
      <h2>${item.title}</h2>
      <p>${item.description}</p>
      <p><strong>Rating:</strong> ${item.rating}</p>
      <a href="review.html?id=${item.id}">View Details</a>
    </div>
  `;
  sliderContainer.appendChild(slide);

  const dot = document.createElement('button');
  dot.addEventListener('click', () => goToSlide(index));
  indicatorsContainer.appendChild(dot);
});

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('#sliderIndicators button');

function updateSlider() {
  sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
}

function goToSlide(index) {
  currentSlide = index;
  updateSlider();
}

document.getElementById('nextSlide').addEventListener('click', nextSlide);
document.getElementById('prevSlide').addEventListener('click', prevSlide);

function startAutoSlide() {
  interval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

document.querySelector('.featured-slider').addEventListener('mouseenter', stopAutoSlide);
document.querySelector('.featured-slider').addEventListener('mouseleave', startAutoSlide);

updateSlider();
startAutoSlide();
