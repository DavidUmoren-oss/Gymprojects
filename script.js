// ------open------free book-----
document.getElementById("Button").addEventListener("click", function () {
  document.querySelector(".bookingModal").style.display = "flex";
});
// ------close free----book
document.querySelector(".close").addEventListener("click", function () {
  document.querySelector(".bookingModal").style.display = "none";
});

// ------open reg---
document.getElementById("bottons").addEventListener("click", function () {
  document.querySelector(".registionForm").style.display = "flex";
});

// ------close reg----
document.querySelector(".closes").addEventListener("click", function () {
  document.querySelector(".registionForm").style.display = "none";
});

let count = 0;
const display = document.getElementById("nun-counter");
const interval = setInterval(() => {
  if (count < 600) {
    display.textContent = count;
    count++;
  } else {
    display.textContent = "600k+";
    clearInterval(interval);

    startSecondcounter();
  }
}, 10);
function startSecondcounter() {
  let number = 0;
  const countup = document.getElementById("num-counter2");
  const shows = setInterval(() => {
    if (number < 10) {
      countup.textContent = number;
      number++;
    } else {
      countup.textContent = "10";
      clearInterval(shows);
    }
  }, 100);
}
let funny = 0;
const countdown = document.getElementById("nuns-counter3");
const showIng = setInterval(() => {
  if (funny < 50) {
    countdown.textContent = funny;
    funny++;
  } else {
    countdown.textContent = "50+";
    clearInterval(showIng);
  }
}, 100);

const scriptURL =
  "https://script.google.com/macros/s/AKfycbx6C325tshbHBs2IDOpfXgeIcoWnK4A-Kn9xKC41zCO2moKdj04NQk3flKHCs3FZJ2_uw/exec";
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msgs");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      msg.innerHTML = "Message sent successfully";
      setTimeout(function () {
        msg.innerHTML = "";
      }, 5000);
      form.reset();
    })
    .catch((error) => console.error("Error!", error.message));
});

// const menuToggle = document.getElementById("menu-toggle");
// const navLinks = document.getElementById("nav-links");

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);
document.querySelectorAll(".link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

let slideIndex = 1;
showslide(slideIndex);

function changeSlide(n){
  showslide(slideIndex += n);
}
function currentSlide(n){
  showslide(slideIndex = n)
}
function showslide(n){
  let funs = document.querySelectorAll(".fun");
  let dots = document.querySelectorAll(".dot");

  if(n > funs.length) slideIndex = 1;
  if(n < 1) slideIndex = funs.length;

  funs.forEach(fun => fun.style.display = "none");
  dots.forEach(dot => dot.classList.remove(".active"));

  funs[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add(".active");
}