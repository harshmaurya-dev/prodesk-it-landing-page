// hamburger menu
var ham = document.getElementById("ham");
var navlinks = document.getElementById("navlinks");

ham.addEventListener("click", function() {
    navlinks.classList.toggle("open");
});

// close menu when link clicked
var links = document.querySelectorAll(".nav-links a");
links.forEach(function(link) {
    link.addEventListener("click", function() {
        navlinks.classList.remove("open");
    });
});

// dark light mode toggle
function toggleTheme() {
    var body = document.body;
    var btn = document.getElementById("toggleBtn");

    body.classList.toggle("light");

    if (body.classList.contains("light")) {
        btn.innerHTML = "☀️";
    } else {
        btn.innerHTML = "🌙";
    }
}