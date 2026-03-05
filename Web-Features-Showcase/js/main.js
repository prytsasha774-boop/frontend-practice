/*
Skrypt odpowiada za animacje, obsługę menu typu "burger", oraz interakcje użytkownika na stronie frontendowej.

Funkcjonalności:
1. Animacja głównego tekstu w sekcji hero po załadowaniu strony.
2. Animacje bloków tekstowych i obrazów w sekcjach feature podczas przewijania strony.
3. Obsługa menu typu "burger" – otwieranie i zamykanie nagłówka oraz zmiana wyglądu po przewinięciu.
*/

// animacja tekstu hero

window.addEventListener("load", () => {
    document.querySelector(".hero-content").classList.add("show");
});

// animacja bloków i obrazów przy scrollu

const textBlocks = document.querySelectorAll(".feature .text");

window.addEventListener("scroll", () => {
    textBlocks.forEach(block => {
        const top = block.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            block.classList.add("show");
        }
    });
});

const images = document.querySelectorAll(".feature img");

window.addEventListener("scroll", () => {
    images.forEach(img => {
        const top = img.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            img.classList.add("show");
        }
    });
});



// menu burger

const burger = document.getElementById("burger");
const header = document.getElementById("header");

burger.addEventListener("click", () => {
  header.classList.toggle("active");
});

// zmiana koloru burgera przy scrollu

window.addEventListener("scroll", () => {
  const heroHeight = document.querySelector(".hero").offsetHeight;

  if (window.scrollY > heroHeight - 80) {
    burger.classList.add("dark");
  } else {
    burger.classList.remove("dark");
  }
});
