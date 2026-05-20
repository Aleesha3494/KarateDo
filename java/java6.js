// Select menu links and button
const menuLinks = document.querySelectorAll(".menu a");
const joinBtn = document.querySelector(".btn");

//  Active menu highlight
menuLinks.forEach(link => {
    link.addEventListener("click", function () {
        menuLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});

//  Join button alert
if (joinBtn) {
    joinBtn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Welcome to Karate-Do! 💪");
    });
}

//  Navbar color change on scroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#000";
    } else {
        navbar.style.background = "transparent";
    }
});