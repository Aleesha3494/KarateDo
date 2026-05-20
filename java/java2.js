// Select the login link inside the navigation buttons
const loginLink = document.querySelector(".nav-btns a");

// Check if the login link exists
if (loginLink) {

    // Add click event listener to the login link
    loginLink.addEventListener("click", function (e) {

        // Prevent default navigation behavior
        e.preventDefault();

        // Show alert message (feature not implemented yet)
        alert("Login feature coming soon!");
    });
}


// Select the "Free Trial" button inside navigation
const trialBtn = document.querySelector(".nav-btns button");

// Check if the button exists
if (trialBtn) {

    // Add click event listener to the button
    trialBtn.addEventListener("click", function () {

        // Change button text to indicate process has started
        this.innerText = "Starting...";

        // Log message in console
        console.log("Free trial started");
    });
}


// Select submit button and input field from hero form
const submitBtn = document.querySelector(".hero-form button");
const inputField = document.querySelector(".hero-form input");

// Check if both elements exist
if (submitBtn && inputField) {

    // Add click event listener to submit button
    submitBtn.addEventListener("click", function () {

        // Get user input and remove extra spaces
        const userInput = inputField.value.trim();

        // Check if input is empty
        if (userInput === "") {

            // Show alert if no input is provided
            alert("Please enter your question!");
        } else {

            // Show user's question in alert
            alert("Your question: " + userInput);

            // Log the input in console
            console.log("User question:", userInput);

            // Clear the input field after submission
            inputField.value = ""; 
        }
    });
}


// Select all elements with class "card"
const cards = document.querySelectorAll(".card");

// Loop through each card
cards.forEach(card => {

    // When mouse enters the card
    card.addEventListener("mouseenter", () => {

        // Slightly enlarge the card
        card.style.transform = "scale(1.1)";

        // Add smooth transition effect
        card.style.transition = "0.3s";
    });

    // When mouse leaves the card
    card.addEventListener("mouseleave", () => {

        // Return card to original size
        card.style.transform = "scale(1)";
    });
});


// Select all images inside grid layout
const gridImages = document.querySelectorAll(".grid img");

// Loop through each image
gridImages.forEach(img => {

    // Add click event listener to each image
    img.addEventListener("click", () => {

        // Show alert message when image is clicked
        alert("This is a Kumite technique!");
    });
});