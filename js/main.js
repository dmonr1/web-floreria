const links = document.querySelectorAll(".nav-link");
const indicator = document.querySelector(".nav-indicator");

links.forEach((link, index) => {
    link.addEventListener("click", () => {

        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        const pos = index * 25; 
        indicator.style.left = `calc(${pos}% + 5px)`;
    });
});

const track = document.querySelector('.services-track');
document.querySelector('.next').onclick = () => track.scrollLeft += 300;
document.querySelector('.prev').onclick = () => track.scrollLeft -= 300;
