const navbar = document.getElementById("navbar");
let scrollTimer;
const style = document.createElement("style");
const navLinks = document.querySelectorAll(".navbar ul li a");



navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});



style.innerHTML = `
  body::-webkit-scrollbar {
    display: none;
  }
`;

document.head.appendChild(style);


window.addEventListener("scroll", () => {
  // show navbar on scroll
  navbar.classList.add("show");

  // reset timer
  clearTimeout(scrollTimer);

  // hide navbar after 5 seconds of no scroll
  scrollTimer = setTimeout(() => {
    navbar.classList.remove("show");
  }, 5000);
});