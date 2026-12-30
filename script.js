const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click" , () => {
    navMenu.classList.toggle("active");

    if(navMenu .classList.contains("active")) {
        menuBtn.innerHTML = "&#10006; Close";
    } else{
        menuBtn.innerHTML = "&#9776; Menu";
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu .classList .remove("active");
        menuBtn .innerHTML = "&#9776; Menu";
    });
});
