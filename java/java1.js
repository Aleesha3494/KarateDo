const categoryLinks = document.querySelectorAll(".category-bar a");

categoryLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault(); 
        categoryLinks.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
        console.log("Category clicked:", this.innerText);
    });
});
const mainImage = document.querySelector(".main-feature img");
if (mainImage) {
    mainImage.addEventListener("click", function () {
        alert("Karate training builds discipline and strength!");
    });
}
window.addEventListener("load", () => {
    const sections = document.querySelectorAll(".left-news, .main-feature, .right-stories");
    sections.forEach((section, index) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(20px)";
        setTimeout(() => {
            section.style.transition = "0.5s ease";
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }, index * 200);
    });
});