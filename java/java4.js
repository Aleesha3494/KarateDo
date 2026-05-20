// Select the button inside the text section
const viewBtn = document.querySelector(".text button");

// Select all paragraph (<p>) elements inside the text section
const paragraphs = document.querySelectorAll(".text p");

// Check if the button exists
if (viewBtn) {

    // If there is more than one paragraph, hide the second one initially
    if (paragraphs.length > 1) {
        paragraphs[1].style.display = "none";
    }

    // Add click event listener to the button
    viewBtn.addEventListener("click", () => {

        // Check if the second paragraph is hidden
        if (paragraphs[1].style.display === "none") {

            // Show the second paragraph
            paragraphs[1].style.display = "block";

            // Change button text to "View Less"
            viewBtn.innerText = "View Less";
        } else {

            // Hide the second paragraph
            paragraphs[1].style.display = "none";

            // Change button text back to "View More"
            viewBtn.innerText = "View More";
        }

        // Log action in console
        console.log("View button clicked");
    });
}


// Select the image inside the image-box
const image = document.querySelector(".image-box img");

// Check if the image exists
if (image) {

    // Add click event listener to the image
    image.addEventListener("click", () => {

        // Show alert when image is clicked
        alert("This is a Kata performance!");
    });
}


// Run this code after the page fully loads
window.addEventListener("load", () => {

    // Select text section and image box
    const textSection = document.querySelector(".text");
    const imageBox = document.querySelector(".image-box");

    // Check if both elements exist
    if (textSection && imageBox) {

        // Set initial hidden position for text (left side)
        textSection.style.opacity = "0";
        textSection.style.transform = "translateX(-30px)";

        // Set initial hidden position for image (right side)
        imageBox.style.opacity = "0";
        imageBox.style.transform = "translateX(30px)";

        // Animate text section after slight delay
        setTimeout(() => {
            textSection.style.transition = "0.5s ease";
            textSection.style.opacity = "1";
            textSection.style.transform = "translateX(0)";
        }, 200);

        // Animate image box after a bit more delay
        setTimeout(() => {
            imageBox.style.transition = "0.5s ease";
            imageBox.style.opacity = "1";
            imageBox.style.transform = "translateX(0)";
        }, 400);
    }
});