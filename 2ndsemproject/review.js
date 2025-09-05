document.addEventListener('DOMContentLoaded', () => {
    const reviewFormContainer = document.getElementById('reviewFormContainer');
    const reviewsList = document.getElementById('reviewsList');
    const loggedInUser = localStorage.getItem('loggedInUser');

    // Review form template
    const reviewFormHTML = `
        <div class="review-form">
            <h3>Write a Review</h3>
            <form id="reviewForm">
                <div class="form-group">
                    <label for="rating">Rating</label>
                    <select id="rating" required>
                        <option value="">Select a rating</option>
                        <option value="5">★★★★★</option>
                        <option value="4">★★★★☆</option>
                        <option value="3">★★★☆☆</option>
                        <option value="2">★★☆☆☆</option>
                        <option value="1">★☆☆☆☆</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="reviewText">Your Review</label>
                    <textarea id="reviewText" placeholder="Write your review..." required></textarea>
                </div>
                <button type="submit" class="submit-review" id="submitReview">Submit Review</button>
            </form>
        </div>
    `;

    // Login prompt template
    const loginPromptHTML = `
        <div class="login-prompt">
            <p>Please <a href="#" id="loginPromptBtn">log in</a> to write a review.</p>
        </div>
    `;

    // Render review form or login prompt based on login status
    function renderReviewSection() {
        if (loggedInUser) {
            reviewFormContainer.innerHTML = reviewFormHTML;
            const reviewForm = document.getElementById('reviewForm');
            const submitButton = document.getElementById('submitReview');
            submitButton.disabled = true; // Initially disable submit button

            // Enable/disable submit button based on form input
            reviewForm.addEventListener('input', () => {
                const rating = document.getElementById('rating').value;
                const reviewText = document.getElementById('reviewText').value.trim();
                submitButton.disabled = !(rating && reviewText);
            });

            // Handle form submission
            reviewForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const rating = document.getElementById('rating').value;
                const reviewText = document.getElementById('reviewText').value.trim();
                
                // Create new review object
                const newReview = {
                    author: loggedInUser,
                    rating: '★'.repeat(parseInt(rating)) + '☆'.repeat(5 - parseInt(rating)),
                    content: reviewText,
                    date: new Date().toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                    })
                };

                // Save review to localStorage
                const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
                reviews.push(newReview);
                localStorage.setItem('reviews', JSON.stringify(reviews));

                // Append new review to the reviews list
                appendReview(newReview);

                // Reset form
                reviewForm.reset();
                submitButton.disabled = true;
            });
        } else {
            reviewFormContainer.innerHTML = loginPromptHTML;
            document.getElementById('loginPromptBtn').addEventListener('click', () => {
                document.getElementById('loginModal').style.display = 'block';
            });
        }
    }

    // Function to append a review to the reviews list
    function appendReview(review) {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        reviewItem.innerHTML = `
            <div class="review-header">
                <div>
                    <span class="review-author">${review.author}</span>
                    <span class="review-rating">${review.rating}</span>
                </div>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-content">${review.content}</div>
        `;
        reviewsList.insertBefore(reviewItem, reviewsList.firstChild);
    }

    // Load existing reviews from localStorage
    function loadReviews() {
        const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        reviews.reverse().forEach(appendReview); // Reverse to show newest first
    }

    // Initialize the review section
    renderReviewSection();
    loadReviews();
});