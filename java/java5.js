// Function to show the form based on selected user type (student or visitor)
function showForm(type) {

    // Get required elements by their IDs
    const choiceBox = document.getElementById("choiceBox");
    const formBox = document.getElementById("formBox");
    const title = document.getElementById("formTitle");

    // Hide the choice selection box
    choiceBox.style.display = "none";

    // Display the form box
    formBox.style.display = "block";

    // Check the selected type
    if (type === "student") {

        // Set title for student registration form
        title.innerText = "Student Registration Form";
    } else {

        // Set title for visitor entry form
        title.innerText = "Visitor Entry Form";
    }
}


// Run this code when the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Select the form element
    const form = document.querySelector("form");

    // Add submit event listener to the form
    form.addEventListener("submit", async function (e) {

        // Prevent default form submission (page reload)
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value
        };

        try {

            // Send data to API
            const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            // Convert response into JSON
            const data = await response.json();

            console.log(data);

            // Show success message
            alert("Form submitted successfully! ✅");

        } catch (error) {

            console.error("Error:", error);

            // Show error message
            alert("Something went wrong ❌");
        }
    });
});