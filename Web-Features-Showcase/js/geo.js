/*
Skrypt odpowiada za animacje, obsługę menu typu "burger" oraz obsługę geolokalizacji użytkownika na stronie frontendowej.

Funkcjonalności:
1. Animacja głównego tekstu w sekcji hero po załadowaniu strony.
2. Animacje bloków tekstowych podczas przewijania strony.
3. Obsługa menu typu "burger" – otwieranie i zamykanie nagłówka oraz zmiana wyglądu po przewinięciu.
4. Płynne przewijanie strony do sekcji Local Storage po kliknięciu przycisku.
5. Pobranie lokalizacji użytkownika za pomocą API geolokalizacji przeglądarki.
6. Wyświetlenie współrzędnych geograficznych (szerokość i długość) w sekcji strony.
7. Pokazanie lokalizacji na mapie Google z odpowiednimi ustawieniami. 
*/


// animacja tekstu hero

window.addEventListener("load", () => {
    document.querySelector(".hero-content").classList.add("show");
});


// menu burger

const burger = document.getElementById("burger");
const header = document.getElementById("header");

burger.addEventListener("click", () => {
  header.classList.toggle("active");
});


window.addEventListener("scroll", () => {
  const heroHeight = document.querySelector(".hero").offsetHeight;

  if (window.scrollY > heroHeight - 80) {
    burger.classList.add("dark");
  } else {
    burger.classList.remove("dark");
  }
});

// geolokalizacja

function showLocation(position) {
    var latitude = position.coords.latitude;
    var longitude = position.coords.longitude;

    document.getElementById("geo").innerHTML =
        "<p>Szerokość geograficzna: " + latitude + "</p>" +
        "<p>Długość geograficzna: " + longitude + "</p>";

    var wspolrzedne = new google.maps.LatLng(latitude, longitude);
    var opcjeMapy = {
        zoom: 14,
        center: wspolrzedne,
        mapTypeId: google.maps.MapTypeId.ROADMAP
    };

    var mapa = new google.maps.Map(
        document.getElementById("mapka"),
        opcjeMapy
    );
}

function errorHandler(error) {
    var output = document.getElementById("geo");
    switch (error.code) {
        case error.PERMISSION_DENIED:
            output.innerHTML = "Użytkownik nie udostępnił danych.";
            break;
        case error.POSITION_UNAVAILABLE:
            output.innerHTML = "Dane lokalizacyjne niedostępne.";
            break;
        case error.TIMEOUT:
            output.innerHTML = "Przekroczono czas żądania.";
            break;
        case error.UNKNOWN_ERROR:
            output.innerHTML = "Wystąpił nieznany błąd.";
            break;
    }
}

function getLocation() {
    if (navigator.geolocation) {
        var options = { timeout: 60000 };
        navigator.geolocation.getCurrentPosition(
            showLocation,
            errorHandler,
            options
        );
    } else {
        alert("Twoja przeglądarka nie wspiera geolokalizacji!");
    }
}

// Scroll do mapy

function scrollToMap() {
    document.getElementById("mapka")
        .scrollIntoView({ behavior: "smooth" });
}
