// Select the login link inside navigation buttons
const loginLink = document.querySelector(".nav-btns a");

// Check if login link exists on the page
if (loginLink) {

    // Add click event listener to the login link
    loginLink.addEventListener("click", function (e) {

        // Prevent default link behavior (page navigation)
        e.preventDefault();

        // Show message since login feature is not implemented yet
        alert("Login feature coming soon!");
    });
}


// Select the "Free Trial" button inside navigation
const trialBtn = document.querySelector(".nav-btns button");

// Check if the button exists
if (trialBtn) {

    // Add click event listener to the button
    trialBtn.addEventListener("click", function () {

        // Change button text when clicked
        this.innerText = "Starting...";

        // Log action in console
        console.log("Free trial started");
    });
}


// Select submit button and input field from hero section form
const submitBtn = document.querySelector(".hero-form button");
const inputField = document.querySelector(".hero-form input");

// Ensure both elements exist before adding functionality
if (submitBtn && inputField) {

    // Add click event listener to submit button
    submitBtn.addEventListener("click", function () {

        // Get user input and remove extra spaces
        const userInput = inputField.value.trim();

        // Check if input is empty
        if (userInput === "") {

            // Alert user to enter something
            alert("Please enter your question!");
        } else {

            // Display entered question in alert
            alert("Your question: " + userInput);

            // Log input in console for debugging
            console.log("User question:", userInput);

            // Clear input field after submission
            inputField.value = ""; 
        }
    });
}


// Select all elements with class "card"
const cards = document.querySelectorAll(".card");

// Loop through each card element
cards.forEach(card => {

    // When mouse enters the card area
    card.addEventListener("mouseenter", () => {

        // Increase size slightly (zoom effect)
        card.style.transform = "scale(1.1)";

        // Apply smooth transition
        card.style.transition = "0.3s";
    });

    // When mouse leaves the card area
    card.addEventListener("mouseleave", () => {

        // Reset card to original size
        card.style.transform = "scale(1)";
    });
});


// Select all images inside the grid layout
const gridImages = document.querySelectorAll(".grid img");

// Loop through each image
gridImages.forEach(img => {

    // Add click event listener to each image
    img.addEventListener("click", () => {

        // Show alert message when image is clicked
        alert("This is a Kumite technique!");
    });
});