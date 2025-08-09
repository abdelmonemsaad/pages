let icon = document.querySelector(".header .links .icons");
let head = document.querySelector(".header .links ul");

icon.onclick = function() {
    head.style.display = "block";

};
head.addEventListener('mouseleave', function() {
    head.style.display = 'none';
});