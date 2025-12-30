// Get DOM elements
const ratingState = document.getElementById('ratingState');
const thankYouState = document.getElementById('thankYouState');
const ratingButtons = document.querySelectorAll('.rating-btn');
const submitBtn = document.getElementById('submitBtn');
const selectedRatingSpan = document.getElementById('selectedRating');

let selectedRating = 0;

// Add click event listeners to rating buttons
ratingButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove selected class from all buttons
        ratingButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Add selected class to clicked button
        button.classList.add('selected');
        
        // Store selected rating
        selectedRating = parseInt(button.getAttribute('data-rating'));
        
        // Enable submit button
        submitBtn.disabled = false;
    });
});

// Add keyboard navigation for rating buttons
ratingButtons.forEach((button, index) => {
    button.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (index + 1) % ratingButtons.length;
            ratingButtons[nextIndex].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (index - 1 + ratingButtons.length) % ratingButtons.length;
            ratingButtons[prevIndex].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            button.click();
        }
    });
});

// Handle submit button click
submitBtn.addEventListener('click', () => {
    if (selectedRating > 0) {
        // Update selected rating text
        selectedRatingSpan.textContent = selectedRating;
        
        // Hide rating state and show thank you state
        ratingState.classList.add('hidden');
        thankYouState.classList.remove('hidden');
    }
});

// Initialize: disable submit button until rating is selected
submitBtn.disabled = true;

